// export default function Section(title, childrent, id) {
//   return (
//     <section id={id}>
//       {/* thuộc tính id, và tên props: id */}
//       <h2>{title}</h2>
//       {childrent}
//     </section>
//   );
// }

// Sử dụng ...props
export default function Section(title, childrent, ...props) {
  return (
    <section {...props}>
      {/* thuộc tính id, và tên props: id */}
      <h2>{title}</h2>
      {childrent}
    </section>
  );
}
