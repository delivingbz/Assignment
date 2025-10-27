import React from "react";
import Header from "../shared/Header";
import Bottom from "../shared/Bottom";

const Contact = () => {
  return (
    <div>
      <div>
        <div>
          <Header />
        </div>
        <div className="my-10 mx-40">
          <h1>Contact Us</h1>
          <p>If you have any questions, feel free to reach out!</p>
          <form className="flex flex-col max-w-md mx-auto my-8">
            <label className="mb-2 font-semibold" htmlFor="name">
              Name:
            </label>
            <input
              className="border border-gray-300 p-2 mb-4 rounded"
              type="text"
              id="name"
              name="name"
              required
            />
            <label className="mb-2 font-semibold" htmlFor="email">
              Email:
            </label>
            <input
              className="border border-gray-300 p-2 mb-4 rounded"
              type="email"
              id="email"
              name="email"
              required
            />
            <label className="mb-2 font-semibold" htmlFor="message">
              Message:
            </label>
            <textarea
              className="border border-gray-300 p-2 mb-4 rounded"
              id="message"
              name="message"
              rows="4"
              required
            ></textarea>
            <button
              className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
              type="submit"
            >
              Submit
            </button>
          </form>
        </div>
        <div>
          <Bottom />
        </div>
      </div>
    </div>
  );
};

export default Contact;
