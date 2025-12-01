import React from "react";
import vdo from './assets/video3.mp4'
export default function hello()
{
  return (
    <section id="home" className="section hero">
      <video className="bg-video" autoPlay muted loop playsInline src={vdo} type="video/mp4">
      </video>
      <h1>Welcome to My React Website</h1>
      <p>
        This is a simple website built with React. You are learning step by step!
      </p>
      <button>Get Started</button>
    </section>
  );
}