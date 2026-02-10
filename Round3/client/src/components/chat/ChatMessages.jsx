import ChatBubble from "./ChatBubble";

export default function ChatMessages({ messages, loading }) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-3 bg-gray-50">
      {messages.map((m, i) => (
        <ChatBubble key={i} role={m.role} content={m.content} />
      ))}

      {loading && (
        <p className="text-sm text-gray-500 mt-2">AI is thinking...</p>
      )}
    </div>
  );
}
