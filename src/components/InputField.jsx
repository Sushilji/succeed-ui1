export default function InputField({ label, name, value, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>{label}</label><br />
      <input
        name={name}
        value={value}
        onChange={onChange}
        style={{ width: "100%", padding: "8px" }}
      />
    </div>
  );
}