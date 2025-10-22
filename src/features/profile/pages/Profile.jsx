import React from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import { useProfile } from "../hooks/useProfile";

export const Profile = () => {
  const { logout } = useAuth();
  const { profile, loading, error } = useProfile();

  const handleLogout = async () => {
    await logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a14] text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-4 text-gray-300">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a14] text-white">
        <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-lg max-w-md text-center">
          {error}
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a14] text-white">
        <p className="text-gray-400">No se pudo cargar el perfil</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#10001a] to-[#1a0033] py-12 px-4 flex justify-center items-center">
      <div className="w-full max-w-3xl bg-[#0b0b14]/80 backdrop-blur-xl border border-[#24243a] rounded-3xl shadow-[0_0_25px_rgba(120,0,255,0.3)] p-8 text-white animate-fadeIn">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold text-purple-400">Mi Perfil</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
          >
            Cerrar Sesión
          </button>
        </div>

        {/* Datos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">ID</p>
              <p className="text-lg font-medium">{profile.id}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Nombre</p>
              <p className="text-lg font-medium">{profile.name}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="text-lg font-medium">{profile.email}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Usuario</p>
              <p className="text-lg font-medium">{profile.user_name}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Teléfono</p>
              <p className="text-lg font-medium">{profile.phone}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Rol</p>
              <span className="inline-block bg-purple-600/30 text-purple-300 px-3 py-1 rounded-full text-sm">
                {profile.role?.name || "N/A"}
              </span>
            </div>

            <div>
              <p className="text-gray-400 text-sm">País</p>
              <p className="text-lg font-medium">{profile.country?.name || "N/A"}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">ID del Rol</p>
              <p className="text-lg font-medium">{profile.role?.id || "N/A"}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">ID del País</p>
              <p className="text-lg font-medium">{profile.country?.id || "N/A"}</p>
            </div>
          </div>
        </div>

        {/* Info Sesión */}
        <div className="mt-10 border-t border-[#2a2a40] pt-6">
          <div className="bg-purple-600/10 border border-purple-500/30 rounded-lg p-5">
            <h3 className="text-purple-400 font-semibold mb-2">Información de la Sesión</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Has iniciado sesión correctamente. Tu token de autenticación se
              encuentra almacenado de forma segura en las cookies del navegador.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
