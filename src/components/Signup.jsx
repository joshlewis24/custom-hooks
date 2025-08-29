import useForm from "../hooks/useForm";

export default function Signup() {
  const { values, handleChange, resetForm } = useForm({ username: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup Data:", values);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input name="username" value={values.username} onChange={handleChange} placeholder="Username" />
      <input name="email" value={values.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={values.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Signup</button>
    </form>
  );
}
