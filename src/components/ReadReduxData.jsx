import { useSelector } from 'react-redux';

export default function ReadReduxData() {
  const blogs = useSelector(state => state.blog?.blogs);

  return (
    <div className="text-center mt-10">
      {blogs?.map((blog, index) => (
        <div key={index}>
          <h2>{blog.title}</h2>
          <p>{blog.description}</p>
        </div>
      ))}
    </div>
  );
}