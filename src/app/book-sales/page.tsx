"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import SidebarLayout from "@/components/layout/sidebar/sidebar-layout";
import { RootState } from "@/app/store/store";
import { getOwnerSales } from "@/lib/api/sales";
import { OwnerSalesResponse } from "@/types/sale";

const PAGE_SIZE = 20;
const etb = (amount: number) => `${amount.toLocaleString()} ETB`;
const card = "rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900";
const muted = "text-sm text-gray-500 dark:text-gray-400";

export default function BookSalesPage() {
    const router = useRouter();
    const token = useSelector((state: RootState) => state.user.session?.token);
    const [page, setPage] = useState(1);
    const [data, setData] = useState<OwnerSalesResponse["data"] | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!token) {
            router.replace("/login");
            return;
        }
        let stale = false;
        setError("");
        getOwnerSales(token, page, PAGE_SIZE)
            .then((res) => !stale && setData(res.data))
            .catch((err) => !stale && setError(err.message || "Could not load your book sales."));
        return () => { stale = true; };
    }, [token, page, router]);

    const pages = data ? Math.max(Math.ceil(data.total / PAGE_SIZE), 1) : 1;

    return (
        <SidebarLayout>
            <h1 className="mb-6 text-2xl font-extrabold">Book sales</h1>

            {error ? (
                <p className="text-red-600">{error}</p>
            ) : !data ? (
                <Loader2 className="h-6 w-6 animate-spin text-[#9407F2]" />
            ) : data.books.length === 0 ? (
                <p className={muted}>No books are linked to your account yet.</p>
            ) : (
                <div className="space-y-8">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            ["Revenue", etb(data.summary.totalRevenue)],
                            ["Copies sold", data.summary.totalSales],
                            ["Refunds", data.summary.refundedCount],
                        ].map(([label, value]) => (
                            <div key={label} className={card}>
                                <p className={muted}>{label}</p>
                                <p className="text-2xl font-bold">{value}</p>
                            </div>
                        ))}
                    </div>

                    <section>
                        <h2 className="mb-3 text-lg font-bold">Your books</h2>
                        <div className="space-y-2">
                            {data.books.map((book) => (
                                <Link key={book._id} href={`/bookdetail/${book._id}`} className={`${card} flex flex-wrap items-center justify-between gap-2`}>
                                    <span className="font-semibold">{book.title}</span>
                                    <span className={muted}>{book.salesCount} sold · {etb(book.revenue)}</span>
                                </Link>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="mb-3 text-lg font-bold">Transactions</h2>
                        {data.sales.length === 0 ? (
                            <p className={muted}>No transactions yet.</p>
                        ) : (
                            <div className={`${card} overflow-x-auto !p-0`}>
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-gray-200 dark:border-gray-700">
                                        <tr>
                                            {["Date", "Book", "Method", "Status", "Amount"].map((h) => (
                                                <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.sales.map((sale) => (
                                            <tr key={sale._id} className="border-b border-gray-100 last:border-0 dark:border-gray-800">
                                                <td className="whitespace-nowrap px-4 py-3">{new Date(sale.createdAt).toLocaleDateString()}</td>
                                                <td className="px-4 py-3">{sale.title}</td>
                                                <td className="px-4 py-3">{sale.method === "TELEBIRR" ? "telebirr" : sale.method?.replace("_", " ") ?? "—"}</td>
                                                <td className={`px-4 py-3 capitalize ${sale.status === "refunded" ? "text-red-600" : "text-green-600"}`}>{sale.status}</td>
                                                <td className="whitespace-nowrap px-4 py-3 font-semibold">{etb(sale.amount)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                        {pages > 1 && (
                            <div className="mt-3 flex items-center justify-end gap-3 text-sm">
                                <button className="font-semibold disabled:opacity-40" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
                                <span className={muted}>Page {page} of {pages}</span>
                                <button className="font-semibold disabled:opacity-40" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
                            </div>
                        )}
                    </section>
                </div>
            )}
        </SidebarLayout>
    );
}
