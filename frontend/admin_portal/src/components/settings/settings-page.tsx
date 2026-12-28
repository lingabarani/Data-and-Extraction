"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Key, Zap, Users, Shield, Globe, Loader2, Eye, EyeOff, Check } from "lucide-react";
import { api } from "@/lib/api";
import { config } from "@/lib/config";
import { logger } from "@/lib/logger";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

interface ApiKey {
  id: string;
  name: string;
  key?: string | null;
  status?: string;
  lastUsedAt?: string | null;
  createdAt?: string | null;
}

interface Workspace {
  id: string;
  name: string;
  slug: string;
}

export function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaceSlug, setWorkspaceSlug] = useState("");
  const [workspaceError, setWorkspaceError] = useState("");

  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [keysLoading, setKeysLoading] = useState(true);

  const [openaiKey, setOpenaiKey] = useState("");
  const [openaiModel, setOpenaiModel] = useState("");
  const [openaiBase, setOpenaiBase] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [savingIntegration, setSavingIntegration] = useState(false);
  const [savedIntegration, setSavedIntegration] = useState(false);


  const loadApiKeys = useCallback(async () => {
    try {
      const keys = await api.get<ApiKey[]>("/settings/api-keys");
      setApiKeys(keys);
    } catch (e) {
      logger.warn("Failed to load source credential status", logger.fromError(e));
      toast.error("Could not load credential status.");
    } finally {
      setKeysLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) void loadApiKeys();
    });
    return () => { active = false; };
  }, [loadApiKeys]);

  useEffect(() => {
    api.get<Workspace>("/workspace")
      .then((workspace) => {
        setWorkspaceName(workspace.name);
        setWorkspaceSlug(workspace.slug);
      })
      .catch((err: unknown) => {
        logger.warn("Failed to load workspace settings", logger.fromError(err));
        setWorkspaceError("Could not load workspace settings.");
      });
  }, []);

  // Load saved AI integration config
  useEffect(() => {
    api.get<Array<{ type: string; config: Record<string, string> }>>("/settings/integrations")
      .then((integrations) => {
        const openai = integrations.find((i) => i.type === "openai");
        if (openai) {
          // The API returns only a masked key; never put that mask back in an editable field.
          setOpenaiKey("");
          setOpenaiModel(openai.config.model ?? "");
          setOpenaiBase(openai.config.baseURL ?? "");
        }
      })
      .catch((err: unknown) => {
        // Non-fatal — integration fields remain at defaults
        logger.warn("Failed to load integration settings", logger.fromError(err));
        toast.error("Could not load integration settings.");
      });
  }, []);

  const saveAiIntegration = async () => {
    setSavingIntegration(true);
    try {
      await api.post("/settings/integrations", {
        type: "openai",
        name: "OpenAI / Compatible API",
        config: {
          ...(openaiKey.trim() ? { apiKey: openaiKey.trim() } : {}),
          model: openaiModel,
          baseURL: openaiBase,
        },
      });
      setSavedIntegration(true);
      setTimeout(() => setSavedIntegration(false), 2000);
    } catch (e) {
      logger.warn("Failed to save integration", logger.fromError(e));
      toast.error("Could not save integration settings.");
    } finally {
      setSavingIntegration(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your workspace settings and integrations</p>
      </div>

      <Tabs defaultValue="workspace">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="workspace">Workspace</TabsTrigger>
          <TabsTrigger value="ai">AI & API Keys</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="danger" className="text-destructive data-[state=active]:text-destructive">
            Danger Zone
          </TabsTrigger>
        </TabsList>

        <TabsContent value="workspace" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <CardTitle className="text-base">Workspace</CardTitle>
              </div>
              <CardDescription>Your workspace information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {workspaceError && (
                <div className="text-sm text-destructive">{workspaceError}</div>
              )}
              <p className="text-xs text-muted-foreground">Workspace changes are unavailable until the API persists updates durably.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Workspace Name</Label>
                  <Input value={workspaceName} readOnly />
                </div>
                <div className="space-y-2">
                  <Label>Slug</Label>
                  <Input value={workspaceSlug} readOnly />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-6">
          {/* AI Integration */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-muted-foreground" />
                <CardTitle className="text-base">AI Configuration</CardTitle>
              </div>
              <CardDescription>Configure your AI provider for lead scoring and content generation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground" role="status">
                {config.appEnv === "production" ? "Integration changes require a durable, approved API." : "Development only: integration changes are held in process memory and are lost on restart."}
              </p>
              <div className="space-y-2">
                <Label>OpenAI API Key</Label>
                <div className="flex gap-2">
                  <Input
                    type={showKey ? "text" : "password"}
                    placeholder="Enter a new provider key only in development"
                    value={openaiKey}
                    onChange={(e) => setOpenaiKey(e.target.value)}
                    disabled={config.appEnv === "production"}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={config.appEnv === "production"}
                    onClick={() => setShowKey((s) => !s)}
                    className="flex-shrink-0"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Used for AI content generation and lead scoring</p>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label>Model</Label>
                <Input
                  placeholder="e.g. gpt-4o-mini, gemini-flash, claude-haiku"
                  value={openaiModel}
                  onChange={(e) => setOpenaiModel(e.target.value)}
                  disabled={config.appEnv === "production"}
                />
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Custom Base URL</Label>
                  <Badge variant="secondary" className="text-xs">Optional (OpenRouter/Ollama)</Badge>
                </div>
                <Input
                  placeholder="e.g. http://localhost:8045/v1"
                  value={openaiBase}
                  onChange={(e) => setOpenaiBase(e.target.value)}
                  disabled={config.appEnv === "production"}
                />
              </div>
              <Button variant="gradient" onClick={saveAiIntegration} disabled={savingIntegration || config.appEnv === "production" || !openaiModel.trim()}>
                {savingIntegration ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : savedIntegration ? (
                  <Check className="mr-2 h-4 w-4" />
                ) : null}
                {savedIntegration ? "Saved!" : "Save AI config"}
              </Button>
            </CardContent>
          </Card>

          {/* Read-only source credential readiness */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-muted-foreground" />
                  <CardTitle className="text-base">Source credential status</CardTitle>
                </div>
              </div>
              <CardDescription>Configured upstream source credentials, returned masked by the API</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground">This list reports configured source credentials. Creation and revocation are unavailable from this screen.</p>
              {/* Key list */}
              {keysLoading ? (
                <div className="flex justify-center py-4">
                  <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                </div>
              ) : apiKeys.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No credential status is available</p>
              ) : (
                <div className="space-y-2">
                  {apiKeys.map((key) => (
                    <div key={key.id} data-testid="key-row" className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm font-medium">{key.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {key.status ?? "Status unavailable"}{key.key ? ` · ${key.key}` : ""}
                          {key.createdAt && ` · Created ${formatDate(key.createdAt)}`}
                          {key.lastUsedAt && ` · Last used ${formatDate(key.lastUsedAt)}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-muted-foreground" />
                <CardTitle className="text-base">Integrations</CardTitle>
              </div>
              <CardDescription>Connect external services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "WhatsApp Business", description: "Send WhatsApp messages to leads" },
                  { name: "Gmail", description: "Send emails directly from DataExtraction Project" },
                  { name: "Telegram", description: "Get notifications via Telegram" },
                  { name: "Webhook", description: "Send data to any HTTP endpoint" },
                ].map((integration) => (
                  <div key={integration.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">{integration.name}</p>
                      <p className="text-xs text-muted-foreground">{integration.description}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <CardTitle className="text-base">Team Members</CardTitle>
              </div>
              <CardDescription>Invite your team to collaborate</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Team directory and invitations require a verified, tenant-scoped API.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="danger">
          <Card className="border-destructive/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-destructive" />
                <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Workspace deletion is unavailable. Contact an authorized operator for data retention requests.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

    </div>
  );
}
