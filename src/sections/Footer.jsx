import { socialImgs } from "../constants";
import "@fontsource/dancing-script";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p>Made with ❤️ in India ~</p>
          {/* <span
            className="text-xl tracking-widest mt-1"
            style={{ fontFamily: "'Dancing Script', cursive", color: '#41b0bf', alignSelf: 'center' }}
          >
            Shubhadip Mazumder
          </span> */}
          <span
            className="text-xl tracking-widest mt-1"
            style={{
              fontFamily: "'Dancing Script', cursive",
              color: "#41b0bf", // teal for "Shubhadip"
              alignSelf: "center",
              fontWeight: "bold",
            }}
          >
            Shubhadip{" "}
            <span
              style={{
                backgroundImage: "url('/images/brush.png')", // image from public folder
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                display: "inline-block",
                padding: "0 6px",
                color: "#5C0336", // dark navy text to match better with the gradient brush
                fontWeight: "bold",
                borderRadius: "4px", // smooth edges if your brush image has straight edges
              }}
            >
              Mazumder
            </span>
          </span>
        </div>

        <div className="socials flex gap-4">
          {socialImgs.map((socialImg, index) => (
            <div key={index} className="icon">
              {socialImg.url ? (
                <a
                  href={socialImg.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={socialImg.imgPath}
                    alt={`${socialImg.name} icon`}
                    className="w-10 h-10 hover:scale-110 transition-transform duration-200"
                  />
                </a>
              ) : (
                <img
                  src={socialImg.imgPath}
                  alt={`${socialImg.name} icon`}
                  className="w-10 h-10"
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Shubhadip | Mazumder. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
