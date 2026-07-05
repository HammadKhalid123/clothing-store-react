import React from "react";

function About() {
  return (
    <div>
      
      <div className="flex flex-row px-72 items-center py-24">
        <div className="flex-1">
          <h2 className="text-[50px] font-semibold ">About Us</h2>
         <div className="w-[400px] text-[20px]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste porro 
            sequi nihil? Asperiores, debitis ad illum error 
            explicabo optio, commodi in totam voluptas dicta
             tempore esse dolorem ab? Facilis labore consectetur quasi veritatis excepturi ipsam.</div>
        </div>
          <img
            src="img4.jpg"
            alt="Image"
            className="w-[450px] h-[350px] object-cover"
          />
        
      </div>
      <div className="py-10 bg-gray-200">
       <h1 className="text-[#e6c925] text-[40px] text-center mb-4">Our Mission</h1>
      <div className="flex items-center">
          <img
            src="img5.jpg"
            alt="Image"
            className="w-[450px] h-[350px] object-cover"
          />
   
         <div className="text-[20px] leading-10 p-20">Our mission is simple: to inspire and empower youngsters to express themselves through fashion. Whether you're looking for the perfect outfit for a 
night out, a casual day at school, or anything in between, Logo has you 
covered. We believe in fashion as a form of self-expression, and our diverse 
range of clothing is designed to cater to every mood and moment</div>
        </div>
      </div>

      <div className="border-2 border-black">
        <h1 className="text-[#e6c925] text-[40px] text-center mb-4 p-14">Our Team</h1>

        <div className="grid grid-cols-4 gap-5">
            <img src="img1.jpg" alt="" />
            <img src="img2.jpg" alt="" />
            <img src="img3.jpg" alt="" />
            <img src="img4.jpg" alt="" />
        </div>
      </div>

      
    </div>
  );
}

export default About;
