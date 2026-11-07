import { Link } from "react-router";

export default function NotFoundPage() {

    return (
        <div>
            <h2>404 Page Not Found</h2>
            <p>The page you requested does not exist</p>
            <Link to="/" className="btn">Back to home</Link>
        </div>
    )
}