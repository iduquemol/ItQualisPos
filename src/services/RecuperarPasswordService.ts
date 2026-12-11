import { API_CONFIG } from "@/config/api.config";
import { IRecuperarPasswordRequest } from "@/types/IRecuperarPasswordRequest";
import { IRecuperarPasswordResponse } from "@/types/IRecuperarPasswordResponse";
import { IRestablecerPasswordRequest } from "@/types/IRestablecerPasswordRequest";

export const RecuperarPasswordService = {
    async solicitarRecuperacion(
        payload: IRecuperarPasswordRequest
    ): Promise<IRecuperarPasswordResponse> {
        try {
            const response = await fetch(
                API_CONFIG.getUrl(API_CONFIG.ENDPOINTS.RECUPERAR_PASSWORD),
                {
                    method: "POST",
                    headers: {
                        ...API_CONFIG.OPTIONS.headers,
                        "Content-Type": "application/json",
                    },
                    mode: "cors",
                    credentials: "same-origin",
                    body: JSON.stringify(payload),
                }
            );

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error(
                    errorData?.mensaje || "Error al solicitar recuperación de contraseña"
                );
            }

            const data: IRecuperarPasswordResponse = await response.json();
            return data;
        } catch (error) {
            console.error(
                "Error en RecuperarPasswordService.solicitarRecuperacion:",
                error
            );
            throw error;
        }
    },

    async restablecerPassword(
        payload: IRestablecerPasswordRequest
    ): Promise<IRecuperarPasswordResponse> {
        try {
            const response = await fetch(
                API_CONFIG.getUrl(API_CONFIG.ENDPOINTS.RESTABLECER_PASSWORD),
                {
                    method: "POST",
                    headers: {
                        ...API_CONFIG.OPTIONS.headers,
                        "Content-Type": "application/json",
                    },
                    mode: "cors",
                    credentials: "same-origin",
                    body: JSON.stringify(payload),
                }
            );

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error(
                    errorData?.mensaje || "Error al restablecer contraseña"
                );
            }

            const data: IRecuperarPasswordResponse = await response.json();
            return data;
        } catch (error) {
            console.error(
                "Error en RecuperarPasswordService.restablecerPassword:",
                error
            );
            throw error;
        }
    },
};