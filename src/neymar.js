import React from 'react';
import './neymar.css';

export const Neymar = () => {
    const register = () => {
        const neymarFan = document.getElementById('neymarFan').value.trim();
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const favoriteGoal = document.getElementById('favoriteGoal').value.trim();
        const password = document.getElementById('password').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();

        if (!neymarFan) return alert("Please confirm if you are a Neymar fan!");
        if (!firstName) return alert("Please enter your first name!");
        if (!lastName) return alert("Please enter your last name!");
        if (!email) return alert("Please enter your email!");
        if (!favoriteGoal) return alert("Please enter your favorite Neymar goal!");
        if (!password) return alert("Please enter a password!");
        if (!phoneNumber) return alert("Please enter your phone number!");

        document.getElementById('resultregister').innerText =
            `Registered Successfully! Welcome ${firstName} ${lastName}, Neymar fan: ${neymarFan}, Favorite Goal: ${favoriteGoal}`;
    };

    return (
        <div className="neymar-portfolio">
            <main className="main-content">
                {/* Heading + Image */}
                <section className="intro-row">
                    <div className="intro-text">
                        <h1>Hi, I’m <span className="highlight-name">Neymar Jr.</span></h1>
                        <h3 className="highlight-role">Professional Footballer</h3>
                        <p>
                            Brazilian superstar known for flair, dribbling, creativity, and game-changing skills at Santos, Barcelona, PSG, and Brazil national team.
                        </p>
                    </div>
                    <div className="profile-section">
                        <div className="circle-bg"></div>
                        <img
                            src="https://goodwallpapers.com/files/preview/960x1708/16451741075386jarntxivybsdbgzxyg81hmcfr8te4pb2xncrejjafaahxadhqesi4kdmeveu5g4p4ug4bblicqxlbnkkmbkiqftsum6t66yega9p.jpg"
                            alt="Neymar Jr."
                            className="profile-img"
                        />
                    </div>
                </section>

                {/* Achievements boxes */}
                <section className="stats-row">
                    <div className="stat-box">
                        <h2>400+</h2>
                        <p>Total Career Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>60+</h2>
                        <p>Goals with Head</p>
                    </div>
                    <div className="stat-box">
                        <h2>70+</h2>
                        <p>Long-Range Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>250+</h2>
                        <p>Left Foot Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>80+</h2>
                        <p>Right Foot Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>70+</h2>
                        <p>As Brazil Captain</p>
                    </div>
                    <div className="stat-box">
                        <h2>15+</h2>
                        <p>Major Club Titles</p>
                    </div>
                    <div className="stat-box">
                        <h2>1</h2>
                        <p>Olympic Gold Medal</p>
                    </div>
                </section>

                {/* Registration Form */}
                <section className="register-section">
                    <div className="register-box">
                        <h2>Register as a Neymar Fan</h2>
                        <form>
                            <input id="neymarFan" type="text" placeholder="Are you a Neymar fan? (Yes/No)" />
                            <input id="firstName" type="text" placeholder="First Name" />
                            <input id="lastName" type="text" placeholder="Last Name" />
                            <input id="email" type="email" placeholder="Email" />
                            <input id="favoriteGoal" type="text" placeholder="Favorite Neymar Goal Type" />
                            <input id="password" type="password" placeholder="Password" />
                            <input id="phoneNumber" type="tel" placeholder="Phone Number" />
                            <button type="button" onClick={register}>Register</button>
                        </form>
                        <p id="resultregister"></p>
                    </div>
                </section>
            </main>
        </div>
    );
};