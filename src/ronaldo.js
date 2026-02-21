import React from 'react';
import './ronaldo.css';
export const Ronaldo = () => {
    const register = () => {
        const ronaldoFan = document.getElementById('ronaldoFan').value.trim();
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const favoriteGoal = document.getElementById('favoriteGoal').value.trim();
        const password = document.getElementById('password').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();

        if (!ronaldoFan) return alert("Please confirm if you are a Ronaldo fan!");
        if (!firstName) return alert("Please enter your first name!");
        if (!lastName) return alert("Please enter your last name!");
        if (!email) return alert("Please enter your email!");
        if (!favoriteGoal) return alert("Please enter your favorite Ronaldo goal!");
        if (!password) return alert("Please enter a password!");
        if (!phoneNumber) return alert("Please enter your phone number!");

        document.getElementById('resultregister').innerText =
            `Registered Successfully! Welcome ${firstName} ${lastName}, Ronaldo fan: ${ronaldoFan}, Favorite Goal: ${favoriteGoal}`;
    };

    return (
        <div className="ronaldo-portfolio">
            <main className="main-content">
                
                <section className="intro-row">
                    <div className="intro-text">
                        <h1>Hi, I’m <span className="highlight-name">Cristiano Ronaldo</span></h1>
                        <h3 className="highlight-role">Professional Footballer</h3>
                        <p>
                            Portuguese superstar known for scoring ability, athleticism, and leadership at Sporting CP, Manchester United, Real Madrid, Juventus, Al Nassr, and Portugal.
                        </p>
                    </div>
                    <div className="profile-section">
                        <div className="circle-bg"></div>
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg"
                            alt="Cristiano Ronaldo"
                            className="profile-img"
                        />
                    </div>
                </section>

                {/* Achievements boxes */}
                <section className="stats-row">
                    <div className="stat-box">
                        <h2>900+</h2>
                        <p>Total Career Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>130+</h2>
                        <p>Goals with Head</p>
                    </div>
                    <div className="stat-box">
                        <h2>110+</h2>
                        <p>Long-Range Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>50+</h2>
                        <p>Left Foot Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>600+</h2>
                        <p>Right Foot Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>120+</h2>
                        <p>As Portugal Captain</p>
                    </div>
                    <div className="stat-box">
                        <h2>5</h2>
                        <p>Ballon d'Or Awards</p>
                    </div>
                    <div className="stat-box">
                        <h2>5</h2>
                        <p>Champions League Titles</p>
                    </div>
                </section>

                {/* Registration Form */}
                <section className="register-section">
                    <div className="register-box">
                        <h2>Register as a Ronaldo Fan</h2>
                        <form>
                            <input id="ronaldoFan" type="text" placeholder="Are you a Ronaldo fan? (Yes/No)" />
                            <input id="firstName" type="text" placeholder="First Name" />
                            <input id="lastName" type="text" placeholder="Last Name" />
                            <input id="email" type="email" placeholder="Email" />
                            <input id="favoriteGoal" type="text" placeholder="Favorite Ronaldo Goal Type" />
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