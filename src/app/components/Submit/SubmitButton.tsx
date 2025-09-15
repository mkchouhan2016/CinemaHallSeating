import React from "react";
interface SubmitButtonProps {
  selectedSeats?: string[];
  subHandler: () => void;
}
const SubmitButton = ({
  selectedSeats = [],
  subHandler,
}: SubmitButtonProps) => {
  const isDisabled = selectedSeats.length === 0;

  return (
    <div className="flex justify-center fixed w-full left-0 bottom-0 bg-white">
      <button
        disabled={isDisabled}
        className={`${
          isDisabled ? "bg-gray-600" : "bg-orange-400"
        } text-white p-2 mt-4 transition w-full cursor-pointer ${
          !isDisabled && "hover:bg-orange-600"
        }`}
        onClick={subHandler}
      >
        {" "}
        Submit
      </button>
    </div>
  );
};

export default SubmitButton;
