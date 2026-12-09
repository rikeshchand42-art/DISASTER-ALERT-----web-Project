export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <section className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-slate-50 px-4 py-10 sm:py-14">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-navy-900">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
        </div>

        {children}

        {footer && (
          <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
            {footer}
          </div>
        )}
      </div>
    </section>
  );
}
