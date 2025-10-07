
import { useNavigate } from "react-router-dom"
import AuraBoot from "./AuraBoot";
import { useEffect } from "react";


export function Landing() {
    const navigate = useNavigate();
    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/about");
        }, 10000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <>
            <AuraBoot />
        </>
    )
}