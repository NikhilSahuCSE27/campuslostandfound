import { useState } from "react";
import api from "../services/api";

function Login({ setIsLoggedIn }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const response = await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

            if(response.data === "Login Success") {

                alert("Login Success");

                setIsLoggedIn(true);
            }
            else {

                alert("Invalid Credentials");
            }

        }
        catch(error) {

            console.log(error);

            alert("Backend Error");
        }
    }

    return (
        <div className="container mt-5">

            <h1>Login</h1>

            <input
                type="email"
                className="form-control mb-3"
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                className="form-control mb-3"
                placeholder="Enter Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                className="btn btn-primary"
                onClick={login}
            >
                Login
            </button>

        </div>
    );
}

export default Login;