/**
 * Property-Based Tests for AI Chat Interface
 * 
 * These tests verify universal properties that should hold across all inputs
 * for the chat interface functionality.
 * 
 * Feature: ai-training-platform
 */

import { describe, it, expect } from '@jest/globals';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import fc from 'fast-check';
import App from '../../App';

describe('Property Tests: Chat Interface', () => {
  /**
   * Property 3: Message Submission Adds to History
   * **Validates: Requirements 3.5**
   * 
   * For any non-empty message content, when a user submits the message through
   * the chat interface, the message should appear in the conversation history
   * with correct type ('user'), timestamp, and content.
   */
  it('should add any non-empty message to conversation history', async () => {
    fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1, maxLength: 500 }).filter(s => s.trim().length > 0),
        async (messageContent) => {
          const { container } = render(<App />);
          
          // Navigate to chat screen
          const chatButton = screen.getByLabelText('Chat with AI');
          fireEvent.click(chatButton);

          // Wait for chat screen to render
          const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
          
          // Get initial message count
          const messagesBefore = container.querySelectorAll('[class*="justify-"]').length;

          // Find send button
          const sendButton = screen.getByLabelText('Send message');

          // Type and send message
          fireEvent.change(input, { target: { value: messageContent } });
          fireEvent.click(sendButton);

          // Verify message was added
          const messagesAfter = container.querySelectorAll('[class*="justify-"]').length;
          expect(messagesAfter).toBeGreaterThan(messagesBefore);

          // Verify the message content appears
          expect(screen.getByText(messageContent)).toBeInTheDocument();
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Message Submission Clears Input
   * **Validates: Requirements 3.8**
   * 
   * For any valid message submission, the chat input field should be cleared
   * (empty string) immediately after submission.
   */
  it('should clear input field after any valid message submission', async () => {
    fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1, maxLength: 500 }).filter(s => s.trim().length > 0),
        async (messageContent) => {
          render(<App />);
          
          // Navigate to chat screen
          const chatButton = screen.getByLabelText('Chat with AI');
          fireEvent.click(chatButton);

          // Wait for chat screen to render
          const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 }) as HTMLInputElement;
          const sendButton = screen.getByLabelText('Send message');

          // Type and send message
          fireEvent.change(input, { target: { value: messageContent } });
          fireEvent.click(sendButton);

          // Verify input is cleared
          expect(input.value).toBe('');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Low Energy Prevents Chat
   * **Validates: Requirements 3.9**
   * 
   * For any energy value less than 10, attempting to send a chat message
   * should display the energy low modal and prevent the message from being sent.
   */
  it('should prevent message submission when energy is below 10', async () => {
    fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1, maxLength: 500 }).filter(s => s.trim().length > 0),
        async (messageContent) => {
          const { container } = render(<App />);
          
          // Navigate to chat screen
          const chatButton = screen.getByLabelText('Chat with AI');
          fireEvent.click(chatButton);

          // Wait for chat screen to render
          const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 }) as HTMLInputElement;
          const sendButton = screen.getByLabelText('Send message');

          // Send messages until energy is low (each message costs 10 energy)
          // Initial energy is 75, so we need to send 7 messages to get to 5 energy
          for (let i = 0; i < 7; i++) {
            fireEvent.change(input, { target: { value: `Test message ${i}` } });
            fireEvent.click(sendButton);
            // Wait a bit for state to update
            await new Promise(resolve => setTimeout(resolve, 50));
          }

          // Get message count before attempting to send with low energy
          const messagesBefore = container.querySelectorAll('[class*="justify-"]').length;

          // Try to send another message with low energy
          fireEvent.change(input, { target: { value: messageContent } });
          fireEvent.click(sendButton);

          // Wait for modal to appear
          await waitFor(() => {
            expect(screen.getByText(/energy low/i)).toBeInTheDocument();
          }, { timeout: 1000 });

          // Verify message was NOT added (count should be the same)
          const messagesAfter = container.querySelectorAll('[class*="justify-"]').length;
          expect(messagesAfter).toBe(messagesBefore);
        }
      ),
      { numRuns: 20 } // Reduced runs due to the complexity of this test
    );
  });

  /**
   * Property 6: Chat Interaction Updates State
   * **Validates: Requirements 3.10**
   * 
   * For any completed chat interaction, the user's energy should decrease by
   * the interaction cost and the user's points should increase by the points earned.
   */
  it('should update energy and points after chat interaction', async () => {
    fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1, maxLength: 500 }).filter(s => s.trim().length > 0),
        async (messageContent) => {
          render(<App />);
          
          // Navigate to chat screen
          const chatButton = screen.getByLabelText('Chat with AI');
          fireEvent.click(chatButton);

          // Wait for chat screen to render
          const input = await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });
          
          // Get initial energy value from the header (should be 75)
          await waitFor(() => {
            expect(screen.getByText('75')).toBeInTheDocument();
          }, { timeout: 1000 });

          // Send a message
          const sendButton = screen.getByLabelText('Send message');

          fireEvent.change(input, { target: { value: messageContent } });
          fireEvent.click(sendButton);

          // Wait for energy to update (should decrease by 10 to 65)
          await waitFor(() => {
            expect(screen.getByText('65')).toBeInTheDocument();
          }, { timeout: 1000 });

          // Wait for AI response and points update
          await waitFor(() => {
            // Look for the points badge that appears after AI response
            const pointsBadge = screen.queryByText(/\+\d+ points/);
            expect(pointsBadge).toBeInTheDocument();
          }, { timeout: 3000 });
        }
      ),
      { numRuns: 20 } // Reduced runs due to async nature
    );
  });

  /**
   * Property 7: AI Messages Display Points Badge
   * **Validates: Requirements 3.6**
   * 
   * For any AI message with a pointsEarned value greater than zero, the message
   * should display a points earned badge showing the correct point value.
   */
  it('should display points badge for AI messages with points earned', async () => {
    fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1, maxLength: 500 }).filter(s => s.trim().length > 0),
        async (messageContent) => {
          render(<App />);
          
          // Navigate to chat screen
          const chatButton = screen.getByLabelText('Chat with AI');
          fireEvent.click(chatButton);

          // Wait for chat screen to render
          await screen.findByPlaceholderText(/ask me anything/i, {}, { timeout: 2000 });

          // Check that existing AI messages with points show badges
          // The initial messages include AI responses with points
          const existingBadges = screen.queryAllByText(/\+\d+ points/);
          expect(existingBadges.length).toBeGreaterThan(0);

          // Send a new message and wait for AI response
          const input = screen.getByPlaceholderText(/ask me anything/i);
          const sendButton = screen.getByLabelText('Send message');

          fireEvent.change(input, { target: { value: messageContent } });
          fireEvent.click(sendButton);

          // Wait for AI response with points badge
          await waitFor(() => {
            const badges = screen.queryAllByText(/\+\d+ points/);
            expect(badges.length).toBeGreaterThan(existingBadges.length);
          }, { timeout: 3000 });
        }
      ),
      { numRuns: 20 } // Reduced runs due to async nature
    );
  });
});
