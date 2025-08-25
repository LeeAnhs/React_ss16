import React, { useState } from 'react';
import '../style/Ex5_UserFrom.css';

const initialState = { name: '', email: '', age: '' };

const UserForm: React.FC = () => {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<typeof initialState | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
    setSubmitted(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.includes('@')) {
      setError('Email không hợp lệ');
      setSubmitted(null);
      return;
    }
    const ageNum = Number(form.age);
    if (isNaN(ageNum) || form.age === '') {
      setError('Tuổi không hợp lệ');
      setSubmitted(null);
      return;
    }
    if (ageNum < 0) {
      setError('Tuổi không được âm');
      setSubmitted(null);
      return;
    }
    setError(null);
    setSubmitted(form);
  };

  const handleReset = () => {
    setForm(initialState);
    setError(null);
    setSubmitted(null);
  };

  return (
    <div className="userform-bg">
      <form className="userform-box" onSubmit={handleSubmit}>
        <div className="userform-title">
          <span role="img" aria-label="form" style={{ marginRight: 8 }}>📝</span>
          <b>Nhập thông tin người dùng</b>
        </div>
        <input
          className="userform-input"
          name="name"
          placeholder="Họ tên"
          value={form.name}
          onChange={handleChange}
        />
        <input
          className="userform-input"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          className="userform-input"
          name="age"
          placeholder="Tuổi"
          value={form.age}
          onChange={handleChange}
        />
        <div className="userform-btns">
          <button className="userform-btn" type="submit">Gửi</button>
          <button className="userform-btn" type="button" onClick={handleReset}>Xóa tất cả</button>
        </div>
        {error && (
          <div className="userform-error">
            <span role="img" aria-label="warning" style={{ marginRight: 6 }}>⚠️</span>
            <b>{error}</b>
          </div>
        )}
      </form>
      {submitted && !error && (
        <div className="userform-result">
          <span role="img" aria-label="check" style={{ marginRight: 8 }}>✅</span>
          <b>Thông tin đã nhập:</b>
          <div>Họ tên: {submitted.name}</div>
          <div>Email: {submitted.email}</div>
          <div>Tuổi: {submitted.age}</div>
        </div>
      )}
    </div>
  );
};

export default UserForm;