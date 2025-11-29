import { renderHomePage } from "./index";

describe("renderHomePage", () => {
  beforeEach(() => {
    // Reset the DOM before each test
    document.body.innerHTML = '<div id="root"></div>';
  });

  test("displays 'Hello, World!' in the root element", () => {
    renderHomePage();
    const rootElement = document.getElementById('root');
    expect(rootElement?.innerHTML).toBe('<h1>Hello, World!</h1>');
  });

  test("logs an error if the root element is not found", () => {
    document.body.innerHTML = ''; // Ensure no root element exists
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {}); // Mock console.error

    renderHomePage();

    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy).toHaveBeenCalledWith('Root element not found!');
    
    errorSpy.mockRestore(); // Restore original console.error
  });
});
