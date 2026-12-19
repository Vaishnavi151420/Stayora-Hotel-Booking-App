
import "./aboutCard.css";

export default function AboutCard({
    image,
    subtitle = "Our Story",
    title,
    description,
    imagePosition = "left",
}) {
    const isImageLeft = imagePosition === "left";

    return (
        <div className="my-5">
            <div className="about-card border-0 shadow rounded-4 overflow-hidden">
                <div className="row g-0 align-items-center">

                    {/* Image */}
                    <div className={`col-md-5 ${isImageLeft ? "order-1" : "order-2"}`}>
                        <img
                            src={image}
                            alt={title}
                            className="img-fluid about-img"
                        />
                    </div>

                    {/* Text */}
                    <div className={`col-md-7 ${isImageLeft ? "order-2" : "order-1"}`}>
                        <div className="card-body p-4 p-lg-5">
                            <h6>{subtitle}</h6>

                            <h3 className="fw-bold mb-3">
                                {title}
                            </h3>

                            <p className="text-muted mb-0">
                                {description}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
