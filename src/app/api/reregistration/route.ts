import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reRegistrations, students, academicYears, classrooms, registrationPayments } from "@/db/schema";
import { eq, isNull, desc, and, inArray } from "drizzle-orm";
import { requireAuth } from "@/lib/rbac";

/**
 * GET /api/reregistration — Ambil daftar konfirmasi daftar ulang siswa lama
 */
export async function GET(req: NextRequest) {
  try {
    await requireAuth();

    const activeLevelCookie = req.cookies.get("active_school_level_id")?.value;
    const schoolLevelId = activeLevelCookie ? parseInt(activeLevelCookie) : 1;

    const requestedYearParam = req.nextUrl.searchParams.get("academicYearId");
    let targetYearId: number | null = requestedYearParam ? parseInt(requestedYearParam) : null;
    if (targetYearId !== null && isNaN(targetYearId)) {
      targetYearId = null;
    }

    if (targetYearId === null) {
      const activeYearRes = await db
        .select({ id: academicYears.id })
        .from(academicYears)
        .where(and(eq(academicYears.isActive, true), isNull(academicYears.deletedAt)))
        .limit(1);
      targetYearId = activeYearRes.length > 0 ? activeYearRes[0].id : null;
    }

    const rows = await db
      .select({
        id: reRegistrations.id,
        status: reRegistrations.status,
        confirmedAt: reRegistrations.confirmedAt,
        notes: reRegistrations.notes,
        createdAt: reRegistrations.createdAt,
        student: {
          id: students.id,
          name: students.name,
          nis: students.nis,
          gender: students.gender,
        },
        classroomName: classrooms.name,
        academicYear: {
          id: academicYears.id,
          year: academicYears.year,
        },
      })
      .from(reRegistrations)
      .innerJoin(students, eq(reRegistrations.studentId, students.id))
      .leftJoin(classrooms, eq(students.classroomId, classrooms.id))
      .leftJoin(academicYears, eq(reRegistrations.academicYearId, academicYears.id))
      .where(
        and(
          isNull(reRegistrations.deletedAt),
          isNull(students.deletedAt),
          eq(students.status, "aktif"),
          eq(students.schoolLevelId, schoolLevelId),
          targetYearId ? eq(reRegistrations.academicYearId, targetYearId) : undefined
        )
      )
      .orderBy(desc(reRegistrations.createdAt));

    const regIds = rows.map((r) => r.id);
    const paymentMap = new Map<number, { is_fee_paid: boolean; is_books_paid: boolean; is_books_received: boolean }>();

    if (regIds.length > 0) {
      const payments = await db
        .select({
          payableId: registrationPayments.payableId,
          paymentType: registrationPayments.paymentType,
          isPaid: registrationPayments.isPaid,
        })
        .from(registrationPayments)
        .where(
          and(
            eq(registrationPayments.payableType, "reregistration"),
            isNull(registrationPayments.deletedAt),
            inArray(registrationPayments.payableId, regIds)
          )
        );

      for (const p of payments) {
        if (!p.payableId) continue;
        const entry = paymentMap.get(p.payableId) ?? {
          is_fee_paid: false,
          is_books_paid: false,
          is_books_received: false,
        };
        if (p.paymentType === "fee" && p.isPaid) entry.is_fee_paid = true;
        if (p.paymentType === "books" && p.isPaid) entry.is_books_paid = true;
        if (p.paymentType === "books_received" && p.isPaid) entry.is_books_received = true;
        paymentMap.set(p.payableId, entry);
      }
    }

    let confirmed = 0;
    let pending = 0;
    let not_registered = 0;

    const data = rows.map((r) => {
      if (r.status === "confirmed") confirmed++;
      else if (r.status === "pending") pending++;
      else if (r.status === "not_registered") not_registered++;

      return {
        id: r.id,
        student_name: r.student.name,
        classroom: r.classroomName || "-",
        gender: r.student.gender === "P" ? "P" : "L",
        status: r.status,
        confirmedAt: r.confirmedAt,
        notes: r.notes,
        createdAt: r.createdAt,
        student: {
          id: r.student.id,
          name: r.student.name,
          nis: r.student.nis,
        },
        academicYear: r.academicYear,
        payment: paymentMap.get(r.id) ?? {
          is_fee_paid: false,
          is_books_paid: false,
          is_books_received: false,
        },
      };
    });

    return NextResponse.json({
      success: true,
      total: data.length,
      confirmed,
      pending,
      not_registered,
      data,
    });
  } catch (error) {
    console.error("Fetch reregistrations error:", error);
    return NextResponse.json({ success: false, message: "Gagal memuat data daftar ulang" }, { status: 500 });
  }
}
