# Restaurant AI Chat Starter App Flow Document

## Onboarding and Sign-In/Sign-Up

When a new user arrives at the restaurant site, they first land on the public home page. From here, the user can choose to create an account or sign in. To sign up, the user clicks the "Sign Up" link in the header, which takes them to a dedicated sign-up page. On this page, they enter their name, email address, and a password. If they prefer, they can also register using a social login option such as Google or GitHub. After submitting the form, the user receives a confirmation email with a link. Clicking this link activates their account and automatically signs them in.

If the user already has an account, they select the "Sign In" link in the header. They enter their email and password on the sign-in page. If the credentials match, they are redirected to their personal dashboard. Should they forget their password, the user clicks a „Forgot Password“ link on the sign-in page, enters their email, and receives a temporary reset link. Following that link leads them to a form where they set a new password. Once the new password is confirmed, they are able to sign in again.

Signing out is done by clicking the "Logout" button in the dashboard header. This action clears the session and returns the user to the public home page.

## Main Dashboard or Home Page

After signing in, the user lands on the main dashboard page. The dashboard has a persistent header at the top showing the restaurant logo, navigation links, and the user’s profile avatar. On the left side, there is a vertical menu listing key areas such as "Chat with AI," "Manage Menu," "Manage FAQs," "Manage Hours," and "Settings." The central area of the dashboard defaults to the AI Chat interface. This interface consists of a chat window with a message history pane and an input field at the bottom.

Outside of the authenticated experience, the public home page welcomes all visitors. This page displays the restaurant name, tagline, a photo or banner, and a call to action to log in or try the AI chat (if it is publicly enabled). Visitors can scroll to see sample menu items and opening hours. The header on the public page offers links to "Home," "About," and "Sign In."

Users move from the main dashboard to other parts of the app by clicking links in the sidebar. Selecting "Chat with AI" always brings the user back to the chat interface. Clicking "Manage Menu" or other management links replaces the central area content with the respective management pages. The user can always return to the public home page by clicking the restaurant logo in the header.

## Detailed Feature Flows and Page Transitions

When the user clicks "Chat with AI," the chat interface displays any previous conversation. The user types a question into the input field and presses Enter. The client sends a request to the `/api/chat` endpoint. On the server, the RAG logic first queries the database for relevant documents using Drizzle ORM and, if enabled, vector search with pgvector. It then constructs a prompt and calls the external AI service. As the AI responds, the server streams data back to the client, and the new message appears in the chat history. If the AI call succeeds, the new message displays normally. If it fails, an error message shows in the chat window with a retry button.

On the "Manage Menu" page, the user sees a list of current menu items. Each item shows its name, description, price, and an edit button. To add a new item, the user clicks an "Add New Item" button, which opens a form overlay. They enter the details and save. The form submits to the `/api/menu` endpoint, and on success, the list refreshes. Editing an existing item opens the same form prefilled with data. Deletion is done by clicking a delete icon, which asks for confirmation in a dialog before removing the item.

The "Manage FAQs" and "Manage Hours" pages follow the same pattern. Both pages display a table of records, provide an add-new button, and allow in-place editing or deletion. All changes go through dedicated API routes such as `/api/faqs` and `/api/hours`.

When the user wants to log out, they click the avatar in the header to open a dropdown, then select "Logout." This ends their session and redirects them to the public home page.

## Settings and Account Management

In the "Settings" section, accessible from the sidebar or the avatar dropdown, the user can update their profile information and change their password. On the profile tab, they see fields for name and email, which they can edit and save. On the password tab, they must provide their current password, a new password, and a confirmation. Submitting the form updates their credentials via the `/api/user` route. Notifications settings, if available, appear on a separate tab. Here the user toggles options for email alerts or newsletters. After saving any changes in Settings, the user stays on the same page and sees a success message.

## Error States and Alternate Paths

If a user enters an incorrect email or password when signing in, the sign-in page shows a red error message under the form. During sign-up, if the email is already in use or the password is too weak, inline validation messages appear next to the affected fields. When using the chat interface, loss of internet connectivity prevents the request from completing. In this case, a banner appears at the top of the chat area stating "Connection lost. Retrying…" If the server is down or the AI API fails, the user sees a chat bubble with an error notice and a prompt to try again.

On management pages, if saving a menu item or FAQ fails, the form displays an error alert at the top explaining what went wrong and how to fix it. If the user navigates to a non-existent route, a friendly 404 page appears with a button to return home. For restricted actions, such as a non-admin attempting to access the management pages, the app redirects them to a "Not Authorized" page and provides a link back to the dashboard or home page.

## Conclusion and Overall App Journey

Starting at the public home page, visitors learn about the restaurant and can explore sample menus and hours. Signing up or signing in brings them into a secure dashboard where they chat with an AI assistant powered by RAG. Restaurant staff who log in use the management pages to update the menu, FAQs, and hours, ensuring the AI assistant has the latest information. Throughout the app, clear navigation, form feedback, and error handling guide users. From the first visit through daily content updates and customer interactions, the flow supports both public engagement and internal administration without confusion.