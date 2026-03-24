import { Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-gray-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Get In Touch</h2>
        
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <div className="flex items-start">
              <Mail className="text-indigo-600 mr-4 mt-1" size={20} />
              <div>
                <h3 className="font-semibold text-lg">Email</h3>
                <a 
                  href="mailto:gharipriya524@gmail.com" 
                  className="text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  gharipriya524@gmail.com
                </a>
              </div>
            </div>
            
            <div className="flex items-start">
              <MapPin className="text-indigo-600 mr-4 mt-1" size={20} />
              <div>
                <h3 className="font-semibold text-lg">Location</h3>
                <p className="text-gray-700">Hyderabad, India</p>
              </div>
            </div>
          </div>
          
          <form 
  className="space-y-6"
  onSubmit={(e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  }}
>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Your Message
              </label>
              <textarea
                id="message"
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                placeholder="How can I help you?"
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md font-medium transition-colors w-full md:w-auto"
            >
              <Send className="mr-2" size={18} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;