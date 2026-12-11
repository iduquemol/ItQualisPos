import { ILoginRequest } from "@/types/ILoginRequest";
import { ILoginResponse } from "@/types/ILoginResponse";
import { API_CONFIG } from "@/config/api.config";

export const AuthService = {
    async login(credentials: ILoginRequest): Promise<ILoginResponse> {
        try {
            const response = await fetch(
                API_CONFIG.getUrl(API_CONFIG.ENDPOINTS.LOGIN),
                {
                    method: "POST",
                    headers: {
                        ...API_CONFIG.OPTIONS.headers,
                        "Content-Type": "application/json"
                    },
                    mode: 'cors',
                    credentials: 'same-origin',
                    body: JSON.stringify({
                        Usuario: credentials.username.trim(),
                        Password: credentials.password
                    })
                }
            );

            const data: ILoginResponse = await response.json().catch(() => ({
                error: true,
                mensaje: "Error al procesar la respuesta del servidor."
            }));

            if (!response.ok || data.error) {
                throw new Error(data.mensaje || "Usuario o contraseña incorrectos.");
            }

            return data;
        } catch (error) {
            console.error('Error en AuthService.login:', error);
            throw error;
        }
    }
};