import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const canvasRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  // 🎨 Fondo animado 3D con ondas violetas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animate = () => {
      time += 0.01;

      // Fondo degradado
      const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGradient.addColorStop(0, "#000000");
      bgGradient.addColorStop(1, "#1a0033");
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Capas de ondas suaves
      const layers = [
        { speed: 0.6, amplitude: 90, offset: 0, color: "rgba(90, 45, 180, 0.25)" },
        { speed: 0.8, amplitude: 70, offset: Math.PI / 2, color: "rgba(120, 50, 200, 0.3)" },
        { speed: 0.4, amplitude: 100, offset: Math.PI / 3, color: "rgba(80, 60, 220, 0.3)" },
      ];

      layers.forEach((layer) => {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        for (let x = 0; x < canvas.width; x++) {
          const y =
            canvas.height * 0.7 +
            Math.sin(x * 0.005 + time * layer.speed + layer.offset) * layer.amplitude;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, layer.color);
        gradient.addColorStop(1, "rgba(0,0,0,0.2)");
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // Partículas flotantes
      ctx.fillStyle = "rgba(150, 80, 255, 0.3)";
      for (let i = 0; i < 25; i++) {
        const x = Math.sin(time * 0.4 + i) * canvas.width * 0.4 + canvas.width / 2;
        const y = Math.cos(time * 0.3 + i * 0.5) * canvas.height * 0.3 + canvas.height / 2;
        const size = Math.sin(time + i) * 3 + 4;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // 🔐 Lógica del login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate("/profile");
    } else {
      setError(result.error || "Error al iniciar sesión");
    }

    setLoading(false);
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-black">
      {/* Fondo animado */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Tarjeta de login (cuadro compacto) */}
      <div
        className="relative z-10 flex flex-col items-center justify-center
        bg-[#0b0b14]/80 backdrop-blur-xl border border-[#24243a]
        rounded-3xl px-10 py-12 w-[380px] mx-auto
        shadow-[0_0_30px_rgba(80,0,200,0.3)] animate-fadeIn"
      >
        <h1 className="text-white text-3xl font-light text-center mb-8">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="w-full flex flex-col space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="w-full px-4 py-4 bg-[#1a1a2e] text-gray-200 placeholder-gray-500
              rounded-lg border border-[#32324d] focus:outline-none focus:border-purple-500
              transition-all duration-300"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            className="w-full px-4 py-4 bg-[#1a1a2e] text-gray-200 placeholder-gray-500
              rounded-lg border border-[#32324d] focus:outline-none focus:border-purple-500
              transition-all duration-300"
          />

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 
              px-4 py-2 rounded-lg text-center text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-4 bg-purple-600 hover:bg-purple-700
              text-white font-medium rounded-lg transition-all duration-300"
          >
            {loading ? "Iniciando..." : "Login"}
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-6">
          ¿No tienes cuenta?{" "}
          <Link
            to="/register"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
};
