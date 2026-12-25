import HRPageHeader from "../components/HRPageHeader";
import PayslipCard from "../components/PayslipCard";
import { demoPayroll } from "../hr.data";

export default function PayslipsPage() {
  return (
    <div>
      <HRPageHeader title="Payslips" description="Review payroll summaries and employee payslip availability." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {demoPayroll.map((record) => (
          <PayslipCard key={record.id} record={record} />
        ))}
      </div>
      <p className="mt-5 text-xs text-slate-500">Payslip downloads are disabled until a secure PDF generation and authorization service is connected.</p>
    </div>
  );
}
