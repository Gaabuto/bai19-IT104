import  { useRef } from 'react';

function ScrollToSection() {
  const myElementRef = useRef<HTMLDivElement>(null); // Tạo một tham chiếu

  const scrollToElement = () => {
    if (myElementRef.current) {
      myElementRef.current.scrollIntoView({
        behavior: 'smooth', // Cuộn mượt mà
        block: 'start'     // Căn chỉnh phần tử ở phía trên cùng của khung nhìn
      });
    }
  };

  return (
    <div>
      <button onClick={scrollToElement}>Cuộn đến phần tử</button>

      <div style={{ height: '1000px' }}>Khoảng cách để cuộn</div>
      <div ref={myElementRef} style={{ backgroundColor: 'lightblue', padding: '20px' }}>
        Đây là phần tử được cuộn đến!
      </div>
    </div>
  );
}

export default ScrollToSection;
