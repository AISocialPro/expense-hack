import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="card-title">Get Started</div>
          <p className="text-sm text-gray-600">Submit your first expense and see live policy previews.</p>
          <Link href="/expenses/new" className="inline-block mt-3 rounded bg-indigo-600 text-white text-sm px-3 py-2">+ Submit Expense</Link>
        </div>
        <div className="card">
          <div className="card-title">Approvals</div>
          <p className="text-sm text-gray-600">Check items pending on you or your team’s SLA.</p>
          <div className="mt-3 space-x-2">
            <Link href="/approvals/pending" className="text-indigo-600 text-sm">Pending for Me →</Link>
            <Link href="/approvals/team" className="text-indigo-600 text-sm">Team Queue →</Link>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Analytics</div>
          <p className="text-sm text-gray-600">Track breach rate and average approval time.</p>
          <Link href="/analytics/overview" className="text-indigo-600 text-sm">Open Analytics →</Link>
        </div>
      </div>
    </div>
  );
}
