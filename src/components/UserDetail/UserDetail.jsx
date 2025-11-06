import { useEffect } from "react"
import "./UserDetail.css"

export default function UserDetail({user, onClose}){
  
    const open = Boolean(user)

    useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const address = user.address ? `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}` : "N/A";
  


    return (
        <div className="backdrop" onClick={onClose} role="presentation" >
            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-detail-title"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="modal-header" >
                    <h2 id="user-detail-title" className="modal-title">
                        {user.name}
                    </h2>
                    <button className="icon-btn" onClick={onClose} aria-label="Close Details" >x</button>
                </header>


                <div className="modal-content">
                    <div className="detail"><strong>Email:</strong> {user.email || "N/A"}</div>
                    <div className="detail"><strong>Company:</strong> {user.company?.name ?? "N/A"}</div>
                    <div className="detail"><strong>Phone:</strong> {user.phone || "N/A"}</div>
                    <div className="detail"><strong>Website:</strong> {user.website || "N/A"}</div>
                    <div className="detail"><strong>Address:</strong> {address}</div>
                    {user.address?.geo && (
                        <div className="detail">
                            <strong>Geo:</strong>lat {user.address.geo.lat}, lng {user.address.geo.lng}
                        </div>
                    )}
                </div>

                <footer className="modal-footer" >
                    <button className="btn secondary" onClick={onClose}>Close</button>
                </footer>

            </div>
        </div>
    )
}
