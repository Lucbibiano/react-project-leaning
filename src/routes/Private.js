import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export default function Private( { children } ) {

    const [isLogado, setIsLogado] = useState(false);
    const [loading, setLoading] = useState(true);
    
    
    useEffect( ()=> {
        const uslogado = localStorage.getItem("@usuario_logado");
        if (uslogado) {
            setIsLogado(true);
        } else {
            setIsLogado(false);
        }
        setLoading(false);
    }, []);

    if (loading) {
        return <div>Carregando...</div>
    }

    if (!isLogado) {
        return <Navigate to="/login" replace={true} />
    }
    
    return children;
}