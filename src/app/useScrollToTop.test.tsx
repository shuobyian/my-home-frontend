import { fireEvent, render, screen } from "@testing-library/react";
import { useScrollToTop } from "@/app/useScrollToTop";
import { Link, MemoryRouter, useNavigate } from "react-router";

function Page() {
  useScrollToTop();
  const navigate = useNavigate();
  return (
    <>
      <Link to='/a?q=1'>검색</Link>
      <Link to='/b'>다른 화면</Link>
      <button onClick={() => navigate(-1)}>뒤로</button>
    </>
  );
}

it("다른 화면으로 옮길 때만 맨 위로 올리고, 검색과 뒤로 가기에서는 위치를 지킨다", () => {
  const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  render(
    <MemoryRouter initialEntries={["/a"]}>
      <Page />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByText("검색"));
  expect(scrollTo).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText("다른 화면"));
  expect(scrollTo).toHaveBeenCalledExactlyOnceWith(0, 0);

  fireEvent.click(screen.getByText("뒤로"));
  expect(scrollTo).toHaveBeenCalledOnce();
});
