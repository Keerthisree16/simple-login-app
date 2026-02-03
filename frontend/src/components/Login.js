import React, { useState } from "react";
import { loginUser } from "../services/authService";

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSubmit = async (e) => {
        e.preveentDefault();

        setSuccessMsg("");
        setErrorMsg("");

        if(!email || !password) {
            setErrorMsg("Email and password required.");
            return;
        }

        if(!emailRegex.test(email)) {
            setErrorMsg("Please enter a valid email.");
            return;
        }

        try {
            console.log("calling api")
            const result = await loginUser(email, password);
            if(result.success) {
                setSuccessMsg(result.message);
            } else {
                setErrorMsg(result.message);
            }
        } catch (err) {
            console.log("api error", err)
            setErrorMsg("Server error.")
        }
    }

    return (
        <div style={styles.container}>
            <h2>Simple Login App</h2>

            <form onSubmit={handleSubmit} style={styles.form}>
                <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
                <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />
                <button type="submit" style={styles.button}>Login</button>
            </form>
            {successMsg && <p style = {styles.success}>{successMsg}</p>}
            {errorMsg && <p style = {styles.success}>{errorMsg}</p>}
        </div>
    );
};

//Styling
const styles = {
    container: {
        width: "350px",
        margin: "80px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "center"
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "15px"
    },
    input: {
        padding: "10px",
        fontSize: "14px"
    },
    button: {
        padding: "10px",
        background: "black",
        color: "white",
        cursor: "pointer"
    },
    success: {
        color: "green",
        marginTop: "15px"
    },
    error: {
        color: "red",
        marginTop: "15px"
    }
};

export default LoginForm;