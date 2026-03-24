import { useState, useRef, useEffect } from 'react';
import { useAgentStore } from '@/stores/agentStore';
import { 
  Send, 
  Paperclip, 
  Smile,
  MoreVertical,
  Phone,
  Video,
  Search,
  Check,
  CheckCheck
} from 'lucide-react';
import { formatTime } from '@/lib/utils';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: Date;
  isMe: boolean;
  status: 'sent' | 'delivered' | 'read';
}

export function ChatView() {
  const agents = useAgentStore((state) => state.agents);
  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0]?.id || '');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const selectedAgent = agents.find((a) => a.id === selectedAgentId);
  
  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Simulate receiving messages
  useEffect(() => {
    if (!selectedAgent) return;
    
    const interval = setInterval(() => {
      const responses = [
        '收到，我正在处理中',
        '这个任务需要一些时间，请稍等',
        '我已经完成了初步分析',
        '需要更多信息才能继续',
        '任务进展顺利，预计按时完成',
        '遇到了一些问题，正在解决',
      ];
      
      if (Math.random() > 0.7) {
        const newMessage: Message = {
          id: Math.random().toString(36).substring(2, 15),
          senderId: selectedAgent.id,
          senderName: selectedAgent.name,
          senderAvatar: selectedAgent.avatarUrl,
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date(),
          isMe: false,
          status: 'read',
        };
        
        setMessages((prev) => [...prev, newMessage]);
      }
    }, 8000);
    
    return () => clearInterval(interval);
  }, [selectedAgent]);
  
  const handleSendMessage = () => {
    if (!inputMessage.trim() || !selectedAgent) return;
    
    const newMessage: Message = {
      id: Math.random().toString(36).substring(2, 15),
      senderId: 'user',
      senderName: '我',
      senderAvatar: '',
      content: inputMessage,
      timestamp: new Date(),
      isMe: true,
      status: 'sent',
    };
    
    setMessages((prev) => [...prev, newMessage]);
    setInputMessage('');
    
    // Simulate message status update
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === newMessage.id ? { ...m, status: 'delivered' } : m
        )
      );
    }, 1000);
    
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === newMessage.id ? { ...m, status: 'read' } : m
        )
      );
    }, 2000);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  return (
    <div className="h-full flex">
      {/* Sidebar - Agent list */}
      <div className="w-72 bg-bg-secondary border-r border-white/5 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-white/5">
          <h2 className="font-semibold text-lg">团队协作</h2>
          <p className="text-sm text-text-muted">与 Agent 实时沟通</p>
        </div>
        
        {/* Search */}
        <div className="p-3">
          <div className="flex items-center gap-2 bg-bg-tertiary border border-white/5 rounded-lg px-3 py-2">
            <Search className="w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="搜索 Agent..."
              className="bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-muted flex-1"
            />
          </div>
        </div>
        
        {/* Agent list */}
        <div className="flex-1 overflow-y-auto">
          {agents.map((agent) => (
            <button
              key={agent.id}
              onClick={() => setSelectedAgentId(agent.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                selectedAgentId === agent.id
                  ? 'bg-accent-primary/10 border-l-2 border-accent-primary'
                  : 'hover:bg-bg-tertiary border-l-2 border-transparent'
              }`}
            >
              <div className="relative">
                <div 
                  className="w-10 h-10 rounded-lg overflow-hidden"
                  style={{ boxShadow: `0 0 8px ${agent.themeColor}40` }}
                >
                  <img
                    src={agent.avatarUrl}
                    alt={agent.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${agent.id}`;
                    }}
                  />
                </div>
                <div 
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-bg-secondary"
                  style={{ 
                    backgroundColor: agent.status === 'idle' ? '#10b981' : 
                                    agent.status === 'working' ? '#f59e0b' : 
                                    agent.status === 'busy' ? '#f43f5e' : '#5c5c6e'
                  }}
                />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-sm">{agent.name}</div>
                <div className="text-xs text-text-muted">{agent.roleName}</div>
              </div>
              <div 
                className="text-xs font-semibold"
                style={{ color: agent.themeColor }}
              >
                Lv.{agent.level}
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        {selectedAgent ? (
          <>
            {/* Chat header */}
            <div className="h-16 border-b border-white/5 flex items-center justify-between px-6">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-lg overflow-hidden"
                  style={{ boxShadow: `0 0 8px ${selectedAgent.themeColor}40` }}
                >
                  <img
                    src={selectedAgent.avatarUrl}
                    alt={selectedAgent.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${selectedAgent.id}`;
                    }}
                  />
                </div>
                <div>
                  <div className="font-semibold">{selectedAgent.name}</div>
                  <div className="text-xs text-text-muted flex items-center gap-1">
                    <span 
                      className="w-2 h-2 rounded-full"
                      style={{ 
                        backgroundColor: selectedAgent.status === 'idle' ? '#10b981' : 
                                        selectedAgent.status === 'working' ? '#f59e0b' : 
                                        selectedAgent.status === 'busy' ? '#f43f5e' : '#5c5c6e'
                      }}
                    />
                    {selectedAgent.status === 'idle' && '在线'}
                    {selectedAgent.status === 'working' && '工作中'}
                    {selectedAgent.status === 'busy' && '忙碌'}
                    {selectedAgent.status === 'offline' && '离线'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors">
                  <Video className="w-5 h-5" />
                </button>
                <button className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-text-muted">
                  <div 
                    className="w-16 h-16 rounded-full mb-4 flex items-center justify-center"
                    style={{ backgroundColor: `${selectedAgent.themeColor}20` }}
                  >
                    <img
                      src={selectedAgent.avatarUrl}
                      alt={selectedAgent.name}
                      className="w-12 h-12 rounded-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${selectedAgent.id}`;
                      }}
                    />
                  </div>
                  <p className="text-lg font-medium text-text-primary">{selectedAgent.name}</p>
                  <p className="text-sm">开始与 {selectedAgent.roleName} 的对话</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.isMe ? 'flex-row-reverse' : ''}`}
                  >
                    <div 
                      className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0"
                      style={!message.isMe ? { boxShadow: `0 0 6px ${selectedAgent.themeColor}40` } : {}}
                    >
                      <img
                        src={message.isMe ? 'https://api.dicebear.com/7.x/avataaars/svg?seed=user' : message.senderAvatar}
                        alt={message.senderName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${message.senderId}`;
                        }}
                      />
                    </div>
                    <div className={`max-w-[70%] ${message.isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm ${
                          message.isMe
                            ? 'bg-accent-primary text-white rounded-br-md'
                            : 'bg-bg-tertiary text-text-primary rounded-bl-md'
                        }`}
                      >
                        {message.content}
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-text-muted">
                        <span>{formatTime(message.timestamp)}</span>
                        {message.isMe && (
                          <span className="flex items-center">
                            {message.status === 'sent' && <Check className="w-3 h-3" />}
                            {message.status === 'delivered' && <CheckCheck className="w-3 h-3" />}
                            {message.status === 'read' && <CheckCheck className="w-3 h-3 text-accent-primary" />}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Input area */}
            <div className="p-4 border-t border-white/5">
              <div className="flex items-end gap-2 bg-bg-tertiary rounded-xl p-2">
                <button className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入消息..."
                  rows={1}
                  className="flex-1 bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-muted resize-none py-2.5 max-h-32"
                  style={{ minHeight: '40px' }}
                />
                <button className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors">
                  <Smile className="w-5 h-5" />
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-accent-primary text-white hover:bg-accent-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-text-muted">
            选择一个 Agent 开始对话
          </div>
        )}
      </div>
    </div>
  );
}
