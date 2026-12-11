import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RecuperarPasswordService } from '@/services/RecuperarPasswordService';
import loginBg from '@/assets/LoginBG.jpg';
import logoNaranja from '@/assets/Logo2.svg';

const RecuperarPassword = () => {
    const [identificador, setIdentificador] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [enviado, setEnviado] = useState(false);
    const [mensajeRespuesta, setMensajeRespuesta] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!identificador.trim()) return;

        setIsLoading(true);
        try {
            const response = await RecuperarPasswordService.solicitarRecuperacion({
                identificador: identificador.trim(),
            });
            setMensajeRespuesta(response.mensaje);
            setEnviado(true);
            toast.success(response.mensaje, { position: 'bottom-center' });
        } catch (error) {
            const message =
                error instanceof Error && error.message
                    ? error.message
                    : 'No fue posible procesar la solicitud.';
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
                        {enviado ? (
                            <div className="p-10 text-center space-y-5">
                                <CheckCircle2 className="h-12 w-12 text-[#FF5733] mx-auto" />
                                <h2 className="text-2xl font-bold text-[#1F2937]">Revisa tu correo</h2>
                                <p className="text-sm text-gray-600">{mensajeRespuesta}</p>
                                <Link
                                    to="/login"
                                    className="inline-flex items-center justify-center w-full h-11 bg-[#FF5733] hover:bg-[#FF6347] text-white font-medium rounded-lg transition-colors"
                                >
                                    Volver a Iniciar Sesión
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <CardHeader className="space-y-2 pb-6 px-10 pt-10">
                                    <h2 className="text-2xl font-bold text-[#1F2937]">Recuperar Contraseña</h2>
                                    <p className="text-sm text-gray-600">
                                        Ingresa tu usuario o correo electrónico registrado y te enviaremos un enlace para restablecerla.
                                    </p>
                                </CardHeader>

                                <CardContent className="space-y-6 px-10">
                                    <div className="space-y-2">
                                        <Label htmlFor="identificador" className="text-[#2D3748] font-medium">
                                            Usuario o Correo
                                        </Label>
                                        <Input
                                            id="identificador"
                                            type="text"
                                            placeholder="Ingresa tu usuario o correo"
                                            value={identificador}
                                            onChange={(e) => setIdentificador(e.target.value)}
                                            required
                                            className="h-11 border-[#E5E7EB] focus:border-[#FF5733] focus:ring-[#FF5733]"
                                        />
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
                                                Enviando...
                                            </>
                                        ) : (
                                            'Enviar enlace de recuperación'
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

export default RecuperarPassword;