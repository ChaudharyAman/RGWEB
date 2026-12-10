import { createEmptyExperienceItem, formatDisplayDate, getTodayYmd } from "../utils/experienceGap";

export default function ExperienceGapSection({
  entries = [],
  onChangeEntries,
  detectedGaps = [],
  gapExplanations = {},
  onChangeGapExplanation,
  itemErrors = {},
  gapErrors = {},
}) {
  const todayYmd = getTodayYmd();

  const handleAdd = () => {
    onChangeEntries([...entries, createEmptyExperienceItem()]);
  };

  const handleRemove = (indexToRemove) => {
    onChangeEntries(entries.filter((_, index) => index !== indexToRemove));
  };

  const handleFieldChange = (index, field, value) => {
    const next = entries.map((entry, idx) => {
      if (idx !== index) return entry;
      if (field === "isCurrent") {
        return {
          ...entry,
          isCurrent: Boolean(value),
          toDate: value ? "" : entry.toDate,
        };
      }
      return { ...entry, [field]: value };
    });
    onChangeEntries(next);
  };

  return (
    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h4 className="text-base font-bold text-slate-900">Work Experience</h4>
          <p className="mt-0.5 text-xs text-slate-500">
            Add your employment history (Company, Role, From/To Dates). Any gap (&gt; 30 days) in between must be explained.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="btn-secondary px-4 py-2 text-xs font-bold"
        >
          + Add Experience
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-[18px] border border-dashed border-slate-300 bg-white px-4 py-5 text-center text-xs text-slate-500">
          No work experience added yet. Click <span className="font-bold text-slate-700">+ Add Experience</span> to include your roles.
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry, index) => {
            const errs = itemErrors[entry.id || index] || {};
            return (
              <div key={entry.id || index} className="rounded-[20px] border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Experience #{index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-shell">Company Name*</label>
                    <input
                      type="text"
                      className={`input-shell ${errs.companyName ? "border-red-300" : ""}`}
                      value={entry.companyName}
                      onChange={(e) => handleFieldChange(index, "companyName", e.target.value)}
                      placeholder="e.g. Resource Gateway"
                    />
                    {errs.companyName ? <p className="mt-1 text-xs text-red-600">{errs.companyName}</p> : null}
                  </div>

                  <div>
                    <label className="label-shell">Role*</label>
                    <input
                      type="text"
                      className={`input-shell ${errs.role ? "border-red-300" : ""}`}
                      value={entry.role}
                      onChange={(e) => handleFieldChange(index, "role", e.target.value)}
                      placeholder="e.g. Software Engineer"
                    />
                    {errs.role ? <p className="mt-1 text-xs text-red-600">{errs.role}</p> : null}
                  </div>

                  <div>
                    <label className="label-shell">From Date*</label>
                    <input
                      type="date"
                      max={todayYmd}
                      className={`input-shell ${errs.fromDate ? "border-red-300" : ""}`}
                      value={entry.fromDate}
                      onChange={(e) => handleFieldChange(index, "fromDate", e.target.value)}
                    />
                    {errs.fromDate ? <p className="mt-1 text-xs text-red-600">{errs.fromDate}</p> : null}
                  </div>

                  <div>
                    <label className="label-shell">To Date{!entry.isCurrent ? "*" : ""}</label>
                    <input
                      type="date"
                      max={todayYmd}
                      min={entry.fromDate || undefined}
                      disabled={entry.isCurrent}
                      className={`input-shell ${entry.isCurrent ? "bg-slate-100 text-slate-400 cursor-not-allowed" : ""} ${errs.toDate ? "border-red-300" : ""}`}
                      value={entry.isCurrent ? "" : entry.toDate}
                      onChange={(e) => handleFieldChange(index, "toDate", e.target.value)}
                    />
                    {errs.toDate ? <p className="mt-1 text-xs text-red-600">{errs.toDate}</p> : null}
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={Boolean(entry.isCurrent)}
                    onChange={(e) => handleFieldChange(index, "isCurrent", e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-cyan-600"
                  />
                  <span className="text-sm font-medium text-slate-700">Currently working here</span>
                </label>
              </div>
            );
          })}
        </div>
      )}

      {detectedGaps.length > 0 ? (
        <div className="rounded-[20px] border border-amber-300 bg-amber-50 p-4 space-y-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
              Experience Gap Detected ({detectedGaps.length}) — Explanation Required
            </p>
            <p className="mt-1 text-xs text-amber-800">
              There is a gap between your listed employments. Please briefly explain each gap below before submitting.
            </p>
          </div>

          <div className="space-y-3">
            {detectedGaps.map((gap, index) => (
              <div key={gap.gapKey} className="rounded-[16px] border border-amber-200 bg-white p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    Gap #{index + 1}: {formatDisplayDate(gap.fromDate)} – {formatDisplayDate(gap.toDate)}
                  </span>
                  <span className="rounded-full border border-amber-200 bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
                    {gap.durationLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Between <span className="font-semibold text-slate-700">{gap.previousCompany}</span> and{" "}
                  <span className="font-semibold text-slate-700">{gap.nextCompany}</span>
                </p>
                <div>
                  <label className="label-shell">Explain this gap*</label>
                  <textarea
                    rows={2}
                    maxLength={1000}
                    className={`input-shell resize-none ${gapErrors[gap.gapKey] ? "border-red-300" : ""}`}
                    value={gapExplanations[gap.gapKey] || ""}
                    onChange={(e) => onChangeGapExplanation(gap.gapKey, e.target.value)}
                    placeholder="e.g. Upskilling, Certification, Medical / Family reason, Freelancing..."
                  />
                  {gapErrors[gap.gapKey] ? <p className="mt-1 text-xs text-red-600">{gapErrors[gap.gapKey]}</p> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : entries.length >= 2 && Object.keys(itemErrors).length === 0 ? (
        <div className="rounded-[16px] border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
          No career gaps (&gt; 30 days) detected between your listed experiences.
        </div>
      ) : null}
    </div>
  );
}
