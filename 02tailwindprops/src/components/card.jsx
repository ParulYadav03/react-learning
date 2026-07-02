import React from "react";

function Card({username , Designation , btntext = 'connect'}){
    return (
        <div className="max-w-sm mx-auto my-8 overflow-hidden rounded-2xl bg-white shadow-lg transition-transform duration-300 hover:scale-[1.02]">
      {/* Cover Image Background */}
      <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

      {/* Profile Content */}
      <div className="relative px-6 pb-6 text-center">
        
        {/* Profile Image Avatar */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2">
          <img
            className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-md"
            src="https://images.pexels.com/photos/3013976/pexels-photo-3013976.jpeg?cs=srgb&dl=pexels-jack-redgate-333633-3013976.jpg&fm=jpg"
            alt="Profile Avatar"
          />
        </div>

        {/* User Details */}
        <div className="pt-20">
          <h2 className="text-xl font-bold text-gray-800">{username}</h2>
          <p className="text-sm font-medium text-indigo-600">{Designation}</p>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Building high-performance web applications with Angular, Java, and Tailwind CSS. Open to new opportunities!
          </p>
        </div>

        {/* Skill Badges */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">React</span>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Node.js</span>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Tailwind</span>
        </div>

        {/* Action Button */}
        <div className="mt-6">
          <button className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 transition-colors cursor-pointer">
            {btntext}
          </button>
        </div>
      </div>
    </div>
    )
}

export default Card;