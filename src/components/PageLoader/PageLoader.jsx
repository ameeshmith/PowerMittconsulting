import BrandMark from '../Brand/BrandMark';
import './PageLoader.css';

export default function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading page content" aria-busy="true">
      <div className="page-loader__mark">
        <BrandMark animate />
      </div>
      <span className="page-loader__text">Loading...</span>
    </div>
  );
}
