import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Register = () => {
  const [formData, setFormData] = useState({
    document_number: '',
    name: '',
    paternal_lastname: '',
    maternal_lastname: '',
    email: '',
    phone: '',
    user_name: '',
    password: '',
    password_confirmation: '',
    last_session: new Date().toISOString().split('T')[0],
    account_statement: true,
    document_type_id: 1,
    country_id: 179
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const canvasRef = useRef(null);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      time += 0.01;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Crear múltiples capas de ondas con efecto 3D
      const layers = [
        { speed: 0.5, amplitude: 80, offset: 0, color: 'rgba(74, 20, 140, 0.4)' },
        { speed: 0.7, amplitude: 60, offset: Math.PI / 3, color: 'rgba(106, 27, 154, 0.3)' },
        { speed: 0.3, amplitude: 100, offset: Math.PI / 2, color: 'rgba(26, 35, 126, 0.5)' },
        { speed: 0.9, amplitude: 50, offset: Math.PI, color: 'rgba(81, 45, 168, 0.25)' }
      ];

      layers.forEach(layer => {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);

        for (let x = 0; x < canvas.width; x++) {
          const y = canvas.height * 0.6 + 
                   Math.sin((x * 0.005) + (time * layer.speed) + layer.offset) * layer.amplitude +
                   Math.sin((x * 0.003) + (time * layer.speed * 0.5)) * (layer.amplitude * 0.5) +
                   Math.cos((x * 0.002) + (time * layer.speed * 1.5)) * (layer.amplitude * 0.3);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, layer.color);
        gradient.addColorStop(0.5, layer.color.replace(/[\d.]+\)$/, '0.2)'));
        gradient.addColorStop(1, layer.color);

        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // Añadir partículas flotantes para efecto 3D
      ctx.fillStyle = 'rgba(147, 51, 234, 0.3)';
      for (let i = 0; i < 30; i++) {
        const x = (Math.sin(time * 0.5 + i) * canvas.width * 0.4) + canvas.width / 2;
        const y = (Math.cos(time * 0.3 + i * 0.5) * canvas.height * 0.3) + canvas.height / 2;
        const size = Math.sin(time + i) * 3 + 4;
        
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validar que las contraseñas coincidan
    if (formData.password !== formData.password_confirmation) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    // Preparar datos para envío (excluir password_confirmation)
    const { password_confirmation, ...userData } = formData;

    const result = await register(userData);
    
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-black">
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Register Card */}
      <div className="relative z-10 flex flex-col items-center justify-center
        bg-[#0D0D1A] backdrop-blur-xl 
        rounded-3xl px-10 py-12 w-[520px] mx-auto 
        shadow-[0_0_40px_rgba(80,0,200,0.25)]">
        
        <h1 className="text-white text-4xl font-light text-center mb-10">
          Crear Cuenta
        </h1>

        <form onSubmit={handleSubmit} className="w-full flex flex-col space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-200 
              placeholder-gray-400 rounded-full border-none focus:ring-2 
              focus:ring-purple-500/50 text-lg transition-all"
          />

          <input
            type="text"
            name="paternal_lastname"
            placeholder="Apellido"
            value={formData.paternal_lastname}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-200 
              placeholder-gray-400 rounded-full border-none focus:ring-2 
              focus:ring-purple-500/50 text-lg transition-all"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-200 
              placeholder-gray-400 rounded-full border-none focus:ring-2 
              focus:ring-purple-500/50 text-lg transition-all"
          />

          <select
            name="document_type_id"
            value={formData.document_type_id}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-400
              rounded-full border-none focus:ring-2 appearance-none
              focus:ring-purple-500/50 text-lg transition-all"
          >
            <option value="1">DNI</option>
            <option value="2">Pasaporte</option>
            <option value="3">Carnet de Extranjería</option>
          </select>

          <input
            type="text"
            name="document_number"
            placeholder="Número de Documento"
            value={formData.document_number}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-200 
              placeholder-gray-400 rounded-full border-none focus:ring-2 
              focus:ring-purple-500/50 text-lg transition-all"
          />

          <select
            name="gender"
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-400
              rounded-full border-none focus:ring-2 appearance-none
              focus:ring-purple-500/50 text-lg transition-all"
          >
            <option value="">Selecciona tu género</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
            <option value="O">Otro</option>
          </select>

          <input
            type="text"
            name="user_name"
            placeholder="Nombre de Usuario"
            value={formData.user_name}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-200 
              placeholder-gray-400 rounded-full border-none focus:ring-2 
              focus:ring-purple-500/50 text-lg transition-all"
          />

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-200 
              placeholder-gray-400 rounded-full border-none focus:ring-2 
              focus:ring-purple-500/50 text-lg transition-all"
          />

          <input
            type="password"
            name="password_confirmation"
            placeholder="Confirmar Contraseña"
            value={formData.password_confirmation}
            onChange={handleChange}
            required
            className="w-full px-6 py-5 bg-[#18182a] text-gray-200 
              placeholder-gray-400 rounded-full border-none focus:ring-2 
              focus:ring-purple-500/50 text-lg transition-all"
          />

          {error && (
            <div className="bg-red-500/10 text-red-300 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600
              text-white rounded-full text-lg font-semibold transition-all mt-2"
          >
            {loading ? "Creando cuenta..." : "Crear Cuenta"}
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-8 text-center">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="text-purple-400 hover:text-purple-300">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </div>
  );
};

