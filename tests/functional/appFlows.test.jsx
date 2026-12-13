import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../../src/App';

vi.mock('../../src/components/PageLoader', () => ({
  default: ({ isLoading }) => (isLoading ? <div data-testid="mock-loader" /> : null),
}));

beforeAll(async () => {
  await Promise.all([
    import('../../src/components/ProjectsComponent'),
    import('../../src/components/CaseStudyModal'),
    import('../../src/components/ContactComponent'),
  ]);
}, 20000);

describe('Functional Tests — End-to-End Portfolio User Flows', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    vi.restoreAllMocks();
  });

  it('toggles dark/light theme and persists choice in localStorage', () => {
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    const themeBtn = screen.getByRole('button', { name: /switch to dark mode/i });
    fireEvent.click(themeBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');

    const lightBtn = screen.getByRole('button', { name: /switch to light mode/i });
    fireEvent.click(lightBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });

  it('navigates Hero slideshow slides via next/prev controls', async () => {
    render(<App />);
    expect(screen.getByText('Core Engineering Philosophy')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /next slide/i }));
    expect(await screen.findByText('Clean Architecture & Algorithmic Precision')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /previous slide/i }));
    expect(await screen.findByText('Core Engineering Philosophy')).toBeInTheDocument();
  });

  it('opens and closes a Project Case Study modal', async () => {
    render(<App />);
    const caseStudyButtons = await screen.findAllByRole(
      'button',
      { name: /view case study/i },
      { timeout: 10000 }
    );
    expect(caseStudyButtons.length).toBeGreaterThan(0);

    fireEvent.click(caseStudyButtons[0]);
    expect(
      await screen.findByText(/Designed to reflect a modern engineering brand/i)
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(
        screen.queryByText(/Designed to reflect a modern engineering brand/i)
      ).not.toBeInTheDocument();
    });
  }, 15000);

  it('validates rich-text contact form, applies formatting, and submits payload to FormSubmit', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: 'true' }),
    });
    global.fetch = mockFetch;

    const { container } = render(<App />);

    const submitBtn = await screen.findByRole(
      'button',
      { name: /send message/i },
      { timeout: 10000 }
    );
    expect(submitBtn).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Alex Rivera' } });
    fireEvent.change(container.querySelector('#contact-email'), { target: { value: 'alex@example.com' } });

    const editor = container.querySelector('#contact-message');
    expect(editor).not.toBeNull();
    editor.innerText = 'Hello Sanmati, interested in collaborating on a React project!';
    fireEvent.input(editor);

    // Click Bold formatting toolbar button
    fireEvent.click(screen.getByRole('button', { name: 'Bold' }));
    expect(document.execCommand).toHaveBeenCalledWith('bold', false, null);

    expect(submitBtn).toBeEnabled();
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    const [url, options] = mockFetch.mock.calls[0];
    expect(url).toBe('https://formsubmit.co/ajax/sanmati1097@gmail.com');
    const body = JSON.parse(options.body);
    expect(body.name).toBe('Alex Rivera');
    expect(body.email).toBe('alex@example.com');
    expect(body.message).toContain('collaborating on a React project!');

    expect(await screen.findByText('Message sent successfully!')).toBeInTheDocument();
  }, 15000);

  it('filters featured projects and copies email address to clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    // Filter projects by Flutter
    const flutterTab = await screen.findByRole('tab', { name: 'Flutter' }, { timeout: 10000 });
    fireEvent.click(flutterTab);
    expect(screen.getByText('Cross-Platform Mobile ATS')).toBeInTheDocument();
    expect(screen.queryByText('Personal Tech & Narrative Blog')).not.toBeInTheDocument();

    // Copy email
    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('sanmati1097@gmail.com');
    });
    expect(await screen.findByText('Copied!')).toBeInTheDocument();
  }, 15000);
});
