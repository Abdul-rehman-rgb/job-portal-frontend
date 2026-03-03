import React from "react";
import Navbar from "../components_lite/Navbar";
import maan from "./maan.jpg";

const Creator = () => {
  return (
    <div>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white shadow-xl rounded-2xl p-8 max-w-4xl w-full">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

            {/* Image Section */}
            <div className="flex justify-center">
              <img
                src={maan}
                alt="Abdul Rehman"
                className="h-72 w-72 object-cover rounded-2xl shadow-lg"
              />
            </div>

            {/* Text Section */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Abdul Rehman
              </h1>

              <h3 className="text-purple-600 font-semibold text-lg mb-4">
                Full Stack Developer
              </h3>

              <p className="text-gray-600 mb-3">
                I am a passionate Full Stack Developer with experience in 
                React.js, React Native, Node.js, Express.js, and MongoDB.
              </p>

              <p className="text-gray-600 mb-3">
                I specialize in building scalable, responsive, and 
                user-friendly web applications with clean architecture 
                and maintainable code.
              </p>

              <p className="text-gray-600 mb-4">
                🎓 BSc Computer Science Graduate – Sir Syed University
              </p>

              {/* Buttons */}
              <div className="flex gap-4 mt-4">
                <a
                  href="https://github.com/Abdul-rehman-rgb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/abdulrehman-fullstack/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  LinkedIn
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Creator;