import { z } from "zod";

export const FriendshipStatusSchema = z.enum([
    "pending",
    "accepted",
    "rejected",
]);
export const RoomStatusSchema = z.enum(["open", "closed"]);
export const RoomMemberRoleSchema = z.enum(["owner", "member"]);
export const RoundPhaseSchema = z.enum([
    "lobby",
    "commenting",
    "guessing",
    "results",
]);

export const PublicUserSchema = z.object({
    id: z.string().uuid(),
    username: z.string(),
    hashcode: z.string(),
    is_active: z.string(),
});

export const RoomMemberSchema = z.object({
    user_id: z.string().uuid(),
    role: RoomMemberRoleSchema,
    is_ready: z.boolean(),
    is_online: z.boolean(),
    current_streak: z.number().int().nonnegative(),
});

export const RoomStateSchema = z.object({
    id: z.string().uuid(),
    code: z.string().nullable(),
    created_id: z.string().uuid(),
    status: RoomStatusSchema,
    comment_duration_seconds: z.number().int(),
    guess_duration_seconds: z.number().int(),
    members: z.array(RoomMemberSchema),
});

export const AnonymousCommentSchema = z.object({
    id: z.string().uuid(),
    to_user_id: z.string().uuid(),
    body: z.string(),
});

export const SubmitGuessPayloadSchema = z.object({
    round_id: z.string().uuid(),
    room_id: z.string().uuid(),
    guess: z
        .array(
            z.object({
                comment_id: z.string().uuid(),
                guess_author_id: z.string().uuid(),
            }),
        )
        .min(1),
});

export const LeaderboardEntrySchema = z.object({
    user_id: z.string().uuid(),
    username: z.string(),
    total_score: z.number().int(),
});

export type PublicUserDto = z.infer<typeof PublicUserSchema>;
export type RoomMemberDto = z.infer<typeof RoomMemberSchema>;
export type RoomStateDto = z.infer<typeof RoomStateSchema>;
export type AnonymouseCommentDto = z.infer<typeof AnonymousCommentSchema>;
export type SubmitGuessPayloadDto = z.infer<typeof SubmitGuessPayloadSchema>;
export type LeaderboadEntryDto = z.infer<typeof LeaderboardEntrySchema>;
