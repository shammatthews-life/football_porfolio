import React from 'react';
import './messi.css';

export const Messi = () => {
    const register = () => {
        const messiFan = document.getElementById('messiFan').value.trim();
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const favoriteGoal = document.getElementById('favoriteGoal').value.trim();
        const password = document.getElementById('password').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();

        if (!messiFan) return alert("Please confirm if you are a Messi fan!");
        if (!firstName) return alert("Please enter your first name!");
        if (!lastName) return alert("Please enter your last name!");
        if (!email) return alert("Please enter your email!");
        if (!favoriteGoal) return alert("Please enter your favorite Messi goal!");
        if (!password) return alert("Please enter a password!");
        if (!phoneNumber) return alert("Please enter your phone number!");

        document.getElementById('resultregister').innerText =
            `Registered Successfully! Welcome ${firstName} ${lastName}, Messi fan: ${messiFan}, Favorite Goal: ${favoriteGoal}`;
    };

    return (
        <div className="messi-portfolio">
            <main className="main-content">
                {/* Heading + Image in same row */}
                <section className="intro-row">
                    <div className="intro-text">
                        <h1>Hi, I’m <span className="highlight-name">Messi</span></h1>
                        <h3 className="highlight-role">Professional Footballer</h3>
                        <p>
                            Legendary Argentine footballer, multiple Ballon d'Or winner, known for incredible skills, vision, and dedication on the pitch.
                        </p>
                    </div>
                    <div className="profile-section">
                        <div className="circle-bg"></div>
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Lionel_Messi_20180626.jpg"
                            alt="Lionel Messi"
                            className="profile-img"
                        />
                    </div>
                </section>

                {/* Stats boxes row */}
                <section className="stats-row">
                    <div className="stat-box">
                        <h2>700+</h2>
                        <p>Total Goals</p>
                    </div>
                    <div className="stat-box">
                        <h2>35</h2>
                        <p>Major Achievements</p>
                    </div>
                    <div className="stat-box">
                        <h2>15</h2>
                        <p>Years Pro</p>
                    </div>
                    <div className="stat-box">
                        <h2>300+</h2>
                        <p>Assists</p>
                    </div>
                </section>

                {/* Register box */}
                <section className="register-section">
                    <div className="register-box">
                        <h2>Register as a Messi Fan</h2>
                        <form>
                            <input id="messiFan" type="text" placeholder="Are you a Messi fan? (Yes/No)" />
                            <input id="firstName" type="text" placeholder="First Name" />
                            <input id="lastName" type="text" placeholder="Last Name" />
                            <input id="email" type="email" placeholder="Email" />
                            <input id="favoriteGoal" type="text" placeholder="Favorite Messi Goal Type" />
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