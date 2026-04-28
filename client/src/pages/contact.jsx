import { useState } from "react";

function Contact() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({
    username: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const inputError = {
      username: !username ? "Username is required" : "",
      email: !email ? "Email is required" : "",
      phone: !phone ? "Phone No is required" : "",
      message: !message ? "Message is required" : "",
    };

    setErrors(inputError);

    const hasError = Object.values(inputError).some(
      (error) => error !== ""
    );

    if (!hasError) {
      const phoneNumber = 923249430801;

      const textMessage = `Hello, I am ${username}.\nEmail: ${email}\nPhone No: ${phone}\nSubject: ${subject}\nMessage: ${message}`;

      const encryptMessage = encodeURIComponent(textMessage);

      const callWhatsApp = `https://wa.me/${phoneNumber}?text=${encryptMessage}`;

      window.open(callWhatsApp);

      setUsername("");
      setEmail("");
      setPhone("");
      setMessage("");
    }
  };

  return (
    <>
      <section className="bg-gray-100 py-10 px-4" id="contact">
        <h2 className="text-3xl font-bold text-center mb-10">
          Contact Us
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 bg-white shadow-lg rounded-xl p-6">
          
          {/* Left Side */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Get in Touch
            </h2>

            <p className="text-gray-600">
              Feel free to reach out to us for any inquiries, support, or
              feedback. We are here to help and answer any questions you may
              have.
            </p>

            <div className="space-y-3 text-gray-700">
              <span>
                <a
                  href="https://wa.me/+923200015752"
                  className="flex items-center gap-2 hover:text-green-500"
                >
                  <i className="fa-solid fa-phone"></i>
                  +92 3234656336
                </a>
              </span>

              <span>
                <a
                  href="mailto:info@talhaportfolio.com"
                  className="flex items-center gap-2 hover:text-blue-500"
                >
                  <i className="fa-solid fa-envelope"></i>
                  info@Hamid's collection.com
                </a>
              </span>

              <span>
                <a
                  href="https://maps.app.goo.gl/owVG9ASRZpaNPVQU7"
                  className="flex items-center gap-2 hover:text-red-500"
                >
                  <i className="fa-solid fa-location-dot"></i>
                  Lahore, Pakistan
                </a>
              </span>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <input
                  type="text"
                  placeholder="Enter Name"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setErrors((prev) => ({ ...prev, username: "" }));
                  }}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.username && (
                  <span className="text-red-500 text-sm">
                    {errors.username}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.email && (
                  <span className="text-red-500 text-sm">
                    {errors.email}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Enter Phone No"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.phone && (
                  <span className="text-red-500 text-sm">|
                    {errors.phone}
                  </span>
                )}
              </div>



              <div>
                <textarea
                  placeholder="Write Your Message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setErrors((prev) => ({ ...prev, message: "" }));
                  }}
                  className="w-full p-3 border rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
                ></textarea>
                {errors.message && (
                  <span className="text-red-500 text-sm">
                    {errors.message}
                  </span>
                )}
              </div>

              <input
                type="submit"
                value="Send Message"
                className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 cursor-pointer"
              />
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;