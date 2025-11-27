import { useState } from "react";
import { Send, MapPin } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    console.log(import.meta.env.VITE_BACKEND_URL)

    try {
      const response = await fetch(import.meta.env.VITE_BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus(result.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus("Server not responding. Try again later.");
    }
  };

  const emailAddress = "23f3002284@ds.study.iitm.ac.in";

  return (
    <section id="contact" className="mx-auto   sm:px-8 p-3">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-extrabold text-gray-900 mb-3">
          Let's Connect
        </h3>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-6    justify-center mx-auto">

        {/* Contact Form */}
        <div className=" w-full   lg:w-1/2 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <h4 className="text-2xl font-bold text-indigo-600 mb-6">
            Send a Direct Message
          </h4>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                name="message"
                rows="4"
                required
                placeholder="Tell me about your project or opportunity..."
                value={formData.message}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              ></textarea>
            </div>

            {/* Status Message */}
            {status && (
              <p className="text-sm text-center text-gray-700">{status}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-md"
            >
              <Send className="w-5 h-5 mr-2" />
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Sidebar */}
        <div className="  p-8 w-full lg:w-fit min-h-11/12 bg-indigo-600 rounded-xl shadow-lg text-white flex flex-col justify-start">
          <h4 className="text-2xl font-bold mb-4">Contact Details</h4>
          <p className="mb-6 text-indigo-100">
            Feel free to reach out directly via email or LinkedIn.
          </p>

          <div className="space-y-4">
            {/* Email */}
            <div className="flex items-start">
              <Send className="w-6 h-6 mr-3 mt-1 text-indigo-300 shrink-0" />
              <div>
                <p className="font-semibold">Email Address</p>
                <a
                  href={`mailto:${emailAddress}`}
                  className="text-indigo-100 hover:text-white underline"
                >
                  {emailAddress}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start">
              <MapPin className="w-6 h-6 mr-3 mt-1 text-indigo-300 shrink-0" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-indigo-100">Gujarat, India (Open to Remote)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
