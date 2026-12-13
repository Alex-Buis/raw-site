// Petits éléments de formulaire au style de la maquette.
export const S = {
  label: { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14, fontWeight: 600, color: '#C4C4CC' },
  input: { minHeight: 44, boxSizing: 'border-box', padding: '0 12px', borderRadius: 8, border: '1px solid #3C3C45', background: '#0E0E11', color: '#E7E7EA', fontSize: 15, fontWeight: 400, width: '100%' },
  area: { minHeight: 110, boxSizing: 'border-box', padding: '10px 12px', borderRadius: 8, border: '1px solid #3C3C45', background: '#0E0E11', color: '#E7E7EA', fontSize: 15, fontWeight: 400, width: '100%', resize: 'vertical' },
  primary: { minHeight: 44, padding: '0 20px', border: 'none', borderRadius: 10, background: '#A78BFA', color: '#0E0E11', fontSize: 15, fontWeight: 700 },
  ghost: { minHeight: 44, padding: '0 16px', border: '1px solid #3C3C45', borderRadius: 10, background: 'transparent', color: '#E7E7EA', fontSize: 14, fontWeight: 600 },
  card: { background: '#17171B', border: '1px solid #2A2A31', borderRadius: 14, padding: 22, display: 'flex', flexDirection: 'column', gap: 14 },
  h3: { margin: 0, fontFamily: 'Chakra Petch, sans-serif', fontSize: 22, color: '#F4F4F5' }
};

export function Field({ label, children, style }) {
  return <label style={{ ...S.label, ...style }}>{label}{children}</label>;
}
export const Input = (p) => <input {...p} style={{ ...S.input, ...p.style }} />;
export const Select = (p) => <select {...p} style={{ ...S.input, ...p.style }} />;
export const Area = (p) => <textarea {...p} style={{ ...S.area, ...p.style }} />;
export const Btn = ({ ghost, style, ...p }) => <button type="button" {...p} style={{ ...(ghost ? S.ghost : S.primary), ...style }} />;

/** Encadré repliable réservé aux officiers. */
export function OfficerBox({ title, children, open }) {
  return (
    <details open={open} style={{ ...S.card, gap: 0, borderColor: '#3B3157' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 700, color: '#C4B5FD', minHeight: 28, display: 'flex', alignItems: 'center', gap: 8 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" /></svg>
        {title}
      </summary>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>{children}</div>
    </details>
  );
}
