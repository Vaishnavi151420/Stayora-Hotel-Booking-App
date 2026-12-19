import { IoIosBed } from "react-icons/io";
import { FaRegStar } from "react-icons/fa";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import "./aboutCom.css";

export default function AboutCom() {
  return (
    <div className="mx-5 ">
      <div className="about-com ">
        <div className="row py-3 align-items-center">
          <div className="col-4 text-center border-end">
            <IoIosBed className="fs-4" />
            <h3>1M +</h3>
            <h6>Happy Travelers</h6>
          </div>

          <div className="col-4 text-center border-end">
            <FaRegStar className="fs-4" />
            <h3>100+</h3>
            <h6>Customer Rating</h6>
          </div>

          <div className="col-4 text-center">
            <TfiHeadphoneAlt className="fs-4" />
            <h3>24/7</h3>
            <h6>Service</h6>
          </div>
        </div>
      </div>
    </div>
  );
}
