// function MainContent(props) {
//   return (
//     <li>
//       <img src={props.image} alt={props.title} />
//       <h2>{props.title}</h2>
//       <p>{props.desc}</p>
//     </li>
//   );
// }

import PropTypes from "prop-types";

// sử dụng Destructuring để giảm thiểu gọi props
function MainContent({ image, title, desc }) {
  return (
    <li>
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{desc}</p>
    </li>
  );
}

MainContent.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  desc: PropTypes.string,
};

export default MainContent;
