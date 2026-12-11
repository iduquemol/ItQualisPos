import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RecuperarPasswordService } from '@/services/RecuperarPasswordService';
import loginBg from '@/assets/LoginBG.jpg';
import logoNaranja from '@/assets/Logo2.svg';

const RestablecerPassword = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get('token') ?? '';

    const [nuevaPassword, setNuevaPassword] = useState('');
    const [confirmarPassword, setConfirmarPassword] = useState('');
    const [mostrarNuevaPassword, setMostrarNuevaPassword] = useState(false);
    const [mostrarConfirmarPassword, setMostrarConfirmarPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const noCoinciden =
        confirmarPassword.length > 0 && nuevaPassword !== confirmarPassword;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!token) {
            toast.error('El enlace de recuperación no es válido.', { position: 'bottom-center' });
            return;
        }

        if (nuevaPassword.length < 6) {
            toast.error('La contraseña debe tener al menos 6 caracteres.', { position: 'bottom-center' });
            return;
        }

        if (nuevaPassword !== confirmarPassword) {
            toast.error('Las contraseñas no coinciden.', { position: 'bottom-center' });
            return;
        }

        setIsLoading(true);
        try {
            const response = await RecuperarPasswordService.restablecerPassword({
                token,
                nuevaPassword,
            });
            toast.success(response.mensaje || 'Contraseña actualizada correctamente.', {
                position: 'bottom-center',
            });
            navigate('/login', { replace: true });
        } catch (error) {
            const message =
                error instanceof Error && error.message
                    ? error.message
                    : 'No fue posible restablecer la contraseña.';
            toast.error(message, { position: 'bottom-center' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${loginBg})` }}
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10 flex flex-col justify-center items-center w-full px-16 lg:px-20">
                    <div className="mb-12">
                        <img src={logoNaranja} alt="Astil Logo" className="h-32 w-auto" />
                    </div>
                    <div className="max-w-xl">
                        <h1 className="text-4xl lg:text-5xl font-normal text-white mb-6 leading-tight">
                            Bienvenido a Astil.
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Optimiza y controla el ecosistema completo de facturación de tu empresa.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#FAF9F6]">
                <div className="w-full max-w-md">
                    <div className="lg:hidden mb-8 text-center">
                        <img src={logoNaranja} alt="Astil Logo" className="h-12 w-auto mx-auto" />
                    </div>

                    <Card className="border-0 shadow-lg bg-white rounded-2xl">
                        {!token ? (
                            <div className="p-10 text-center space-y-5">
                                <h2 className="text-2xl font-bold text-[#1F2937]">Enlace inválido</h2>
                                <p className="text-sm text-gray-600">
                                    No se encontró un token válido en la URL. Solicita un nuevo enlace de recuperación.
                                </p>
                                <Link
                                    to="/recuperar-password"
                                    className="inline-flex items-center justify-center w-full h-11 bg-[#FF5733] hover:bg-[#FF6347] text-white font-medium rounded-lg transition-colors"
                                >
                                    Solicitar nuevo enlace
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <CardHeader className="space-y-2 pb-6 px-10 pt-10">
                                    <h2 className="text-2xl font-bold text-[#1F2937]">Nueva Contraseña</h2>
                                    <p className="text-sm text-gray-600">
                                        Ingresa y confirma tu nueva contraseña para acceder nuevamente.
                                    </p>
                                </CardHeader>

                                <CardContent className="space-y-6 px-10">
                                    <div className="space-y-2">
                                        <Label htmlFor="nuevaPassword" className="text-[#2D3748] font-medium">
                                            Nueva Contraseña
                                        </Label>
                                        <div className="relative">
                                            <Input
                                                id="nuevaPassword"
                                                type={mostrarNuevaPassword ? 'text' : 'password'}
                                                placeholder="Mínimo 6 caracteres"
                                                value={nuevaPassword}
                                                onChange={(e) => setNuevaPassword(e.target.value)}
                                                required
                                                className="h-11 pr-10 border-[#E5E7EB] focus:border-[#FF5733] focus:ring-[#FF5733]"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setMostrarNuevaPassword((prev) => !prev)}
                                                aria-label={
                                                    mostrarNuevaPassword
                                                        ? 'Ocultar nueva contraseña'
                                                        : 'Mostrar nueva contraseña'
                                                }
                                                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-[#1F2937]"
                                            >
                                                {mostrarNuevaPassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="confirmarPassword" className="text-[#2D3748] font-medium">
                                            Confirmar Contraseña
                                        </Label>
                                        <div className="relative">
                                            <Input
                                                id="confirmarPassword"
                                                type={mostrarConfirmarPassword ? 'text' : 'password'}
                                                placeholder="Repite tu nueva contraseña"
                                                value={confirmarPassword}
                                                onChange={(e) => setConfirmarPassword(e.target.value)}
                                                required
                                                className={`h-11 pr-10 border-[#E5E7EB] focus:border-[#FF5733] focus:ring-[#FF5733] ${
                                                    noCoinciden ? 'border-red-400 focus:border-red-500' : ''
                                                }`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setMostrarConfirmarPassword((prev) => !prev)}
                                                aria-label={
                                                    mostrarConfirmarPassword
                                                        ? 'Ocultar confirmación de contraseña'
                                                        : 'Mostrar confirmación de contraseña'
                                                }
                                                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-[#1F2937]"
                                            >
                                                {mostrarConfirmarPassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                        {noCoinciden && (
                                            <p className="text-xs text-red-600">
                                                Las contraseñas no coinciden.
                                            </p>
                                        )}
                                    </div>
                                </CardContent>

                                <CardFooter className="flex flex-col space-y-4 px-10 pb-10">
                                    <Button
                                        type="submit"
                                        className="w-full h-11 bg-[#FF5733] hover:bg-[#FF6347] text-white font-medium rounded-lg transition-colors"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Actualizando...
                                            </>
                                        ) : (
                                            'Guardar nueva contraseña'
                                        )}
                                    </Button>

                                    <Link
                                        to="/login"
                                        className="inline-flex items-center justify-center text-sm text-[#FF5733] hover:text-[#FF6347] font-medium"
                                    >
                                        <ArrowLeft className="mr-1.5 h-4 w-4" />
                                        Volver a Iniciar Sesión
                                    </Link>
                                </CardFooter>
                            </form>
                        )}
                    </Card>

                    <div className="text-center mt-8 text-sm text-gray-500">
                        <p>© 2026 It Qualis. Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestablecerPassword;