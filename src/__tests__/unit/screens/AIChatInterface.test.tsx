/**
 * Unit Tests for AI Chat Interface Screen
 * 
 * Tests specific examples and edge cases for the chat interface functionality.
 * Requirements: 3.3, 3.4, 3.5, 3.8, 3.10
 */

import { describe, it, expect } from '@jest/globals';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../../../App';

describe('Unit Tests: AI Chat Interface', () => {
  /**
   * Test message rendering with correct styling
   * Requirements: 3.3, 3.4
   */
  describe('Message Rendering', () => {
    it('should render AI messages with purple bubbles aligned to the left', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Check for AI messages (initial messages include AI responses)
      const aiMessageContent = screen.getByText(/Hello! I'm your AI finance tutor/i);
      expect(aiMessageContent).toBeInTheDocument();

      // Verify the message bubble has the correct styling (purple background)
      const messageBubble = aiMessageContent.closest('div');
      expect(messageBubble).toHaveClass('bg-purple-600');
    });

    it('should render user messages with gradient bubbles aligned to the right', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      const sendButton = screen.getByLabelText('Send message');

      // Send a user message
      const userMessage = 'This is a test message';
      fireEvent.change(input, { target: { value: userMessage } });
      fireEvent.click(sendButton);

      // Verify the message appears
      const userMessageContent = screen.getByText(userMessage);
      expect(userMessageContent).toBeInTheDocument();

      // Verify the message bubble has gradient styling
      const messageBubble = userMessageContent.closest('div');
      expect(messageBubble?.className).toContain('bg-gradient-to-br');
      expect(messageBubble?.className).toContain('from-primary');
      expect(messageBubble?.className).toContain('to-secondary');
    });

    it('should display timestamps for all messages', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Check that timestamps are displayed (they follow the format HH:MM)
      const timestamps = screen.getAllByText(/\d{1,2}:\d{2}/);
      expect(timestamps.length).toBeGreaterThan(0);
    });

    it('should display points earned badge for AI messages with points', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Check for points badges (initial AI messages have points)
      const pointsBadges = screen.getAllByText(/\+\d+ points/);
      expect(pointsBadges.length).toBeGreaterThan(0);

      // Verify badge styling
      const badge = pointsBadges[0].closest('div');
      expect(badge).toHaveClass('bg-green-500');
    });
  });

  /**
   * Test empty message validation
   * Requirements: 3.8
   */
  describe('Message Validation', () => {
    it('should not send empty messages', async () => {
      const { container } = render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      const sendButton = screen.getByLabelText('Send message');

      // Get initial message count
      const messagesBefore = container.querySelectorAll('[class*="justify-"]').length;

      // Try to send empty message
      fireEvent.change(input, { target: { value: '' } });
      fireEvent.click(sendButton);

      // Verify no new message was added
      const messagesAfter = container.querySelectorAll('[class*="justify-"]').length;
      expect(messagesAfter).toBe(messagesBefore);
    });

    it('should not send whitespace-only messages', async () => {
      const { container } = render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      const sendButton = screen.getByLabelText('Send message');

      // Get initial message count
      const messagesBefore = container.querySelectorAll('[class*="justify-"]').length;

      // Try to send whitespace-only message
      fireEvent.change(input, { target: { value: '   ' } });
      fireEvent.click(sendButton);

      // Verify no new message was added
      const messagesAfter = container.querySelectorAll('[class*="justify-"]').length;
      expect(messagesAfter).toBe(messagesBefore);
    });

    it('should disable send button when input is empty', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      const sendButton = screen.getByLabelText('Send message');

      // Clear input
      fireEvent.change(input, { target: { value: '' } });

      // Verify send button is disabled
      expect(sendButton).toBeDisabled();
    });
  });

  /**
   * Test energy deduction on message send
   * Requirements: 3.10
   */
  describe('Energy Management', () => {
    it('should deduct 10 energy when sending a message', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      
      // Verify initial energy is 75
      expect(screen.getByText('75')).toBeInTheDocument();

      // Send a message
      const sendButton = screen.getByLabelText('Send message');
      fireEvent.change(input, { target: { value: 'Test message' } });
      fireEvent.click(sendButton);

      // Wait for energy to update to 65
      await waitFor(() => {
        expect(screen.getByText('65')).toBeInTheDocument();
      }, { timeout: 1000 });
    });

    it('should show energy low modal when energy is below 10', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      const sendButton = screen.getByLabelText('Send message');

      // Send 7 messages to reduce energy from 75 to 5
      for (let i = 0; i < 7; i++) {
        fireEvent.change(input, { target: { value: `Message ${i}` } });
        fireEvent.click(sendButton);
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      // Try to send another message
      fireEvent.change(input, { target: { value: 'Final message' } });
      fireEvent.click(sendButton);

      // Verify energy low modal appears
      await waitFor(() => {
        expect(screen.getByText(/energy low/i)).toBeInTheDocument();
      }, { timeout: 1000 });
    });

    it('should display current energy in chat header', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Verify energy display is present in header
      expect(screen.getByText('75')).toBeInTheDocument();
    });
  });

  /**
   * Test AI response simulation
   * Requirements: 3.5, 3.10
   */
  describe('AI Response', () => {
    it('should simulate AI response after user message', async () => {
      const { container } = render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      const sendButton = screen.getByLabelText('Send message');

      // Get initial message count
      const messagesBefore = container.querySelectorAll('[class*="justify-"]').length;

      // Send a message
      fireEvent.change(input, { target: { value: 'Tell me about finance' } });
      fireEvent.click(sendButton);

      // Wait for AI response (should add 2 messages: user + AI)
      await waitFor(() => {
        const messagesAfter = container.querySelectorAll('[class*="justify-"]').length;
        expect(messagesAfter).toBe(messagesBefore + 2);
      }, { timeout: 3000 });
    });

    it('should award points with AI response', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
      const sendButton = screen.getByLabelText('Send message');

      // Count existing points badges
      const badgesBefore = screen.queryAllByText(/\+\d+ points/).length;

      // Send a message
      fireEvent.change(input, { target: { value: 'What is blockchain?' } });
      fireEvent.click(sendButton);

      // Wait for AI response with points badge
      await waitFor(() => {
        const badgesAfter = screen.queryAllByText(/\+\d+ points/).length;
        expect(badgesAfter).toBe(badgesBefore + 1);
      }, { timeout: 3000 });
    });
  });

  /**
   * Test chat interface navigation and controls
   * Requirements: 3.1, 3.7
   */
  describe('Navigation and Controls', () => {
    it('should display back button in chat header', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Verify back button is present
      const backButton = screen.getByLabelText('Go back');
      expect(backButton).toBeInTheDocument();
    });

    it('should navigate back to home when back button is clicked', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Click back button
      const backButton = screen.getByLabelText('Go back');
      fireEvent.click(backButton);

      // Verify we're back on home screen (check for home-specific elements)
      await waitFor(() => {
        expect(screen.getByText('Total Points')).toBeInTheDocument();
      }, { timeout: 1000 });
    });

    it('should display attach button in input bar', async () => {
      render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Verify attach button is present
      const attachButton = screen.getByLabelText('Attach file');
      expect(attachButton).toBeInTheDocument();
    });

    it('should support Enter key to send message', async () => {
      const { container } = render(<App />);
      
      // Navigate to chat screen
      const chatButton = screen.getByLabelText('Chat with AI');
      fireEvent.click(chatButton);

      // Wait for chat screen to render
      const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

      // Get initial message count
      const messagesBefore = container.querySelectorAll('[class*="justify-"]').length;

      // Type message and press Enter
      fireEvent.change(input, { target: { value: 'Test with Enter key' } });
      fireEvent.keyPress(input, { key: 'Enter', code: 'Enter', charCode: 13 });

      // Verify message was sent
      await waitFor(() => {
        const messagesAfter = container.querySelectorAll('[class*="justify-"]').length;
        expect(messagesAfter).toBeGreaterThan(messagesBefore);
      }, { timeout: 500 });
    });
  });
});
