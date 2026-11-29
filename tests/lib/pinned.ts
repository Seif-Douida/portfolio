// A sword's repo link must be a permalink pinned to a full commit SHA, a pull request, or a CI run
// (a run id never changes what it points at).
export const pinned =
  /^https:\/\/github\.com\/Seif-Douida\/(patch|job-insight|Elden-Lore)\/(blob\/[0-9a-f]{40}\/\S+|pull\/\d+|actions\/runs\/\d+)$/;
