"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface MessageInputPanelProps {
  message: string;
  onMessageChange: (message: string) => void;
  onSend: () => void;
  maxLength?: number;
}

export function MessageInputPanel({ 
  message, 
  onMessageChange, 
  onSend,
  maxLength = 80 
}: MessageInputPanelProps) {
  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-4">
        <h3 className="text-2xl font-extrabold text-gray-700 mb-4">메시지 입력</h3>
        
        <div className="space-y-4">
          <Textarea
            placeholder="메시지를 입력하세요..."
            value={message}
            onChange={(e) => onMessageChange(e.target.value.slice(0, maxLength))}
            className="text-sm min-h-[200px] resize-none"
            maxLength={maxLength}
          />
          <div className="flex items-center justify-between">
            <Button 
              size="default" 
              className="text-sm font-semibold"
              onClick={onSend}
            >
              메시지 발송
            </Button>
            <span className="text-sm text-gray-500">
              ({message.length}/{maxLength}자)
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
