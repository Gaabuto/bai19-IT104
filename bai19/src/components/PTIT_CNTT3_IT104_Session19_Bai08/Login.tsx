import React, { useState } from "react";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!usernameError && !passwordError && username && password) {
      if (username === "admin" && password === "123") {
        alert(" Đăng nhập thành công");
      } else {
        alert(" Sai tên hoặc mật khẩu");
      }
    } else {
      alert("Form không hợp lệ, vui lòng kiểm tra lại");
    }
  };

  const checkUsername = (value: string) => {
    setUsername(value);
    if (value.length < 3) {
      setUsernameError("Tên đăng nhập phải có ít nhất 3 ký tự");
    } else {
      setUsernameError("");
    }
  };

  const checkPassword = (value: string) => {
    setPassword(value);
    if (value.length < 3) {
      setPasswordError("Mật khẩu phải có ít nhất 3 ký tự");
    } else {
      setPasswordError("");
    }
  };

  return (
    <div>
      <h2>Đăng nhập</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tên đăng nhập: </label>
          <input
            type="text"
            value={username}
            onChange={(e) => checkUsername(e.target.value)}
          />
          <p style={{ color: "red" }}>{usernameError}</p>
        </div>
        <div>
          <label>Mật khẩu: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => checkPassword(e.target.value)}
          />
          <p style={{ color: "red" }}>{passwordError}</p>
        </div>
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
}
