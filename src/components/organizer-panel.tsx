"use client";

import { useMemo, useState } from "react";
import { Check, Plus, Trash2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  autoOrganize,
  categoryCounts,
  TRACK_INBOX,
  trackProgress,
} from "@/lib/organizer";
import { useStore } from "@/lib/store";
import { formatShortDate, todayKey } from "@/lib/dates";

export function OrganizerPanel() {
  const {
    state,
    addProgressItem,
    deleteProgressItem,
    updateProgressItem,
    addTrack,
    addTrackCategory,
  } = useStore();

  const tracks = state.tracks ?? [];
  const items = useMemo(
    () => state.progressItems ?? [],
    [state.progressItems],
  );

  const [title, setTitle] = useState("");
  const [trackOverride, setTrackOverride] = useState("");
  const [categoryOverride, setCategoryOverride] = useState("");
  const [activeTrack, setActiveTrack] = useState<string>("all");
  const [newTrackName, setNewTrackName] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const suggestion = autoOrganize(title, tracks);
  const trackId = trackOverride || suggestion.trackId;
  const activeTrackObj = tracks.find((t) => t.id === trackId);
  const category =
    categoryOverride ||
    (activeTrackObj?.categories.includes(suggestion.category)
      ? suggestion.category
      : activeTrackObj?.categories[0]) ||
    suggestion.category;

  const usedAuto = !trackOverride && !categoryOverride && suggestion.confidence !== "none";

  const visibleTracks =
    activeTrack === "all" ? tracks : tracks.filter((t) => t.id === activeTrack);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !trackId || !category) return;
    addProgressItem({
      title: title.trim(),
      trackId,
      category,
      source: usedAuto ? "auto" : "manual",
    });
    setTitle("");
    setTrackOverride("");
    setCategoryOverride("");
  }

  function createTrack(e: React.FormEvent) {
    e.preventDefault();
    if (!newTrackName.trim()) return;
    addTrack(newTrackName.trim());
    setNewTrackName("");
  }

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <p className="text-[11px] uppercase tracking-[0.2em] text-teal/80 animate-rune">
          Codex
        </p>
        <h2 className="mt-1 font-heading text-3xl font-semibold text-ink">Auto organizer</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Log anything you finish — NeetCode, ML concepts, piano, or a custom
          craft. We file it under a track and category; you can fix the filing.
        </p>
        <p className="mt-2 text-sm text-teal">
          {items.length} completed across {tracks.filter((t) => t.id !== TRACK_INBOX).length} tracks
        </p>
      </div>

      <form
        onSubmit={submit}
        className="animate-rise space-y-3 rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm"
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-muted-foreground">
          <Sparkles className="size-3.5 text-teal" />
          Quick log
        </div>
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium">What did you complete?</span>
          <Input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setTrackOverride("");
              setCategoryOverride("");
            }}
            placeholder="Two Sum, C major scale, backprop notes…"
            className="h-10"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block space-y-1.5 text-sm">
            <span className="font-medium">Track</span>
            <select
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              value={trackId}
              onChange={(e) => {
                setTrackOverride(e.target.value);
                setCategoryOverride("");
              }}
            >
              {tracks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1.5 text-sm">
            <span className="font-medium">Category</span>
            <select
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              value={category}
              onChange={(e) => setCategoryOverride(e.target.value)}
            >
              {(activeTrackObj?.categories ?? [category]).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>

        {title.trim() && (
          <p className="rounded-lg bg-secondary/70 px-3 py-2 text-xs text-muted-foreground">
            {suggestion.reason}
            {suggestion.confidence === "exact" && " · high confidence"}
            {suggestion.confidence === "guess" && " · review before saving"}
            {suggestion.confidence === "none" && " · pick track manually"}
          </p>
        )}

        <Button
          type="submit"
          className="h-10 w-full bg-teal text-teal-foreground hover:bg-teal/90 sm:w-auto"
          disabled={!title.trim()}
        >
          <Plus className="size-4" data-icon="inline-start" />
          Mark completed
        </Button>
      </form>

      <section className="animate-rise grid gap-2 sm:grid-cols-2">
        {tracks
          .filter((t) => t.id !== TRACK_INBOX)
          .map((t) => {
            const prog = trackProgress(t, items);
            const pct =
              prog.categoriesTotal === 0
                ? 0
                : Math.round(
                    (prog.categoriesTouched / prog.categoriesTotal) * 100,
                  );
            return (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  setActiveTrack((cur) => (cur === t.id ? "all" : t.id))
                }
                className={`rounded-2xl border p-4 text-left transition ${
                  activeTrack === t.id
                    ? "border-teal/50 bg-teal/10 ring-2 ring-ink/20"
                    : "border-border/70 bg-card/70 hover:border-teal/30"
                }`}
              >
                <p className="font-heading text-lg text-ink">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.blurb}</p>
                <p className="mt-2 text-sm">
                  {prog.total} done · {prog.categoriesTouched}/
                  {prog.categoriesTotal} categories
                </p>
                <Progress value={pct} className="mt-2 h-1.5" />
              </button>
            );
          })}
      </section>

      <div className="animate-rise flex gap-2 overflow-x-auto pb-1">
        <Chip
          active={activeTrack === "all"}
          onClick={() => setActiveTrack("all")}
          label="All tracks"
        />
        {tracks.map((t) => (
          <Chip
            key={t.id}
            active={activeTrack === t.id}
            onClick={() => setActiveTrack(t.id)}
            label={`${t.name}${
              items.filter((i) => i.trackId === t.id).length
                ? ` · ${items.filter((i) => i.trackId === t.id).length}`
                : ""
            }`}
          />
        ))}
      </div>

      <form
        onSubmit={createTrack}
        className="animate-rise flex flex-wrap gap-2 rounded-2xl border border-dashed border-border bg-card/50 p-4"
      >
        <Input
          value={newTrackName}
          onChange={(e) => setNewTrackName(e.target.value)}
          placeholder="New track (e.g. Spanish, Gym)"
          className="h-9 min-w-[12rem] flex-1"
        />
        <Button type="submit" variant="outline" disabled={!newTrackName.trim()}>
          Add track
        </Button>
      </form>

      <div className="space-y-4">
        {visibleTracks.map((track, i) => {
          const counts = categoryCounts(items, track.id);
          const trackItems = items.filter((it) => it.trackId === track.id);
          return (
            <section
              key={track.id}
              className="animate-rise rounded-2xl border border-border/70 bg-card/70 p-4 backdrop-blur-sm sm:p-5"
              style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-xl text-ink">{track.name}</h3>
                  <p className="text-xs text-muted-foreground">{track.blurb}</p>
                </div>
                <span className="rounded-md bg-teal/15 px-2 py-0.5 text-xs text-ink">
                  {trackItems.length} completed
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {track.categories.map((c) => (
                  <span
                    key={c}
                    className={`rounded-md px-2 py-0.5 text-[11px] ${
                      (counts.get(c) ?? 0) > 0
                        ? "bg-teal/20 text-ink"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {c}
                    {(counts.get(c) ?? 0) > 0 ? ` · ${counts.get(c)}` : ""}
                  </span>
                ))}
              </div>

              {track.id !== TRACK_INBOX && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Input
                    value={activeTrack === track.id ? newCategory : ""}
                    onChange={(e) => {
                      setActiveTrack(track.id);
                      setNewCategory(e.target.value);
                    }}
                    onFocus={() => setActiveTrack(track.id)}
                    placeholder="Add category"
                    className="h-8 max-w-[14rem] text-xs"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={!newCategory.trim() || activeTrack !== track.id}
                    onClick={() => {
                      addTrackCategory(track.id, newCategory);
                      setNewCategory("");
                    }}
                  >
                    Add
                  </Button>
                </div>
              )}

              {trackItems.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  Nothing filed here yet. Log a completion above.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {track.categories.map((cat) => {
                    const list = trackItems.filter((it) => it.category === cat);
                    if (list.length === 0) return null;
                    return (
                      <li key={cat} className="space-y-1.5">
                        <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                          {cat} · completed
                        </p>
                        {list.map((prob) => {
                          const day = prob.completedAt.slice(0, 10);
                          return (
                            <div
                              key={prob.id}
                              className="flex gap-2 rounded-xl bg-secondary/50 px-3 py-2"
                            >
                              <Check className="mt-0.5 size-4 shrink-0 text-teal" />
                              <div className="min-w-0 flex-1">
                                <p className="font-medium leading-snug">
                                  {prob.title}
                                </p>
                                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                                  <span>
                                    {day === todayKey()
                                      ? "Today"
                                      : formatShortDate(day)}
                                  </span>
                                  <span>
                                    {prob.source === "auto"
                                      ? "auto-filed"
                                      : "manual"}
                                  </span>
                                  <select
                                    className="max-w-[9rem] rounded border border-border bg-background px-1.5 py-0.5"
                                    value={prob.trackId}
                                    onChange={(e) => {
                                      const nextTrack = tracks.find(
                                        (t) => t.id === e.target.value,
                                      );
                                      updateProgressItem(prob.id, {
                                        trackId: e.target.value,
                                        category:
                                          nextTrack?.categories[0] ??
                                          prob.category,
                                      });
                                    }}
                                    aria-label="Change track"
                                  >
                                    {tracks.map((t) => (
                                      <option key={t.id} value={t.id}>
                                        {t.name}
                                      </option>
                                    ))}
                                  </select>
                                  <select
                                    className="max-w-[11rem] rounded border border-border bg-background px-1.5 py-0.5"
                                    value={prob.category}
                                    onChange={(e) =>
                                      updateProgressItem(prob.id, {
                                        category: e.target.value,
                                      })
                                    }
                                    aria-label="Change category"
                                  >
                                    {(
                                      tracks.find((t) => t.id === prob.trackId)
                                        ?.categories ?? [prob.category]
                                    ).map((c) => (
                                      <option key={c} value={c}>
                                        {c}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="shrink-0 text-muted-foreground hover:text-destructive"
                                onClick={() => deleteProgressItem(prob.id)}
                                aria-label="Remove"
                              >
                                <Trash2 className="size-4" />
                              </Button>
                            </div>
                          );
                        })}
                      </li>
                    );
                  })}
                  {/* items whose category isn’t on the track list anymore */}
                  {trackItems
                    .filter((it) => !track.categories.includes(it.category))
                    .map((prob) => (
                      <div
                        key={prob.id}
                        className="flex gap-2 rounded-xl bg-secondary/50 px-3 py-2"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-teal" />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium">{prob.title}</p>
                          <p className="text-[11px] text-muted-foreground">
                            {prob.category}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteProgressItem(prob.id)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
        active
          ? "bg-ink text-primary-foreground"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
      }`}
    >
      {label}
    </button>
  );
}
