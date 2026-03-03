import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";

const Category = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Mern Developer",
  "Data Scientist",
  "DevOps Engineer",
  "Machine Learning Engineer",
  "Artificial Intelligence Engineer",
  "Cybersecurity Engineer",
  "Product Manager",
  "UX/UI Designer",
  "Graphics Engineer",
  "Graphics Designer",
  "Video Editor",
];

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchjobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
          Categories
        </h1>
        <p className="text-gray-600 mt-2 max-w-md mx-auto">
          Explore our extensive job market and find the perfect role for you.
        </p>
      </div>

      <Carousel className="w-full max-w-5xl mx-auto">
        <CarouselContent className="gap-4">
          {Category.map((category, index) => (
            <CarouselItem key={index} className="md:basis-1/3 sm:basis-1/2 flex justify-center">
              <Button
                onClick={() => searchjobHandler(category)}
                className="px-4 py-2 bg-purple-100 text-purple-700 hover:bg-purple-200 hover:scale-105 transition-transform rounded-full shadow-sm"
              >
                {category}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="flex justify-between mt-4 px-4">
          <CarouselPrevious className="bg-purple-600 text-white rounded-full p-2 hover:bg-purple-700 transition" />
          <CarouselNext className="bg-purple-600 text-white rounded-full p-2 hover:bg-purple-700 transition" />
        </div>
      </Carousel>
    </div>
  );
};

export default Categories;