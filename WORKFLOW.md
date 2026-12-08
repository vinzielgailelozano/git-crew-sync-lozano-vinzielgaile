\# WORKFLOW.md — Crew Sync Lab

\*\*Student:\*\* Lozano, Vinziel Gaile S. (lozano.vinzielgaile)



\## Task 1 – Push a change from Clone A

In Clone A, I added time-and-a-half pay for hours over 8 to `calculatePay`, committed, and pushed.



!\[Task 1 evidence](screenshots/task1.png)





\## Task 2 – Diverge from Clone B and get rejected

In Clone B, without fetching, I changed `calculatePay` to round instead of truncate, committed, and my push was rejected.



!\[Task 2 evidence](screenshots/task2.png)





\## Task 3 – Reconcile with a merge

In Clone B, I fetched and merged, resolved the conflict so both overtime and rounding work, and pushed. I then fixed a wrong expected value in one test, and all tests passed.



!\[Task 3 conflict, resolution and push](screenshots/task3.png)

!\[Task 3 all tests passing](screenshots/task3b.png)





\## Task 4 – Diverge again, reconcile with a rebase

In Clone A, without fetching, I added a holiday double-pay option and my push was rejected. I fetched, rebased, resolved the conflict, continued the rebase, and pushed without force.



!\[Task 4 rejected push](screenshots/task4a.png)

!\[Task 4 rebase conflict and resolution](screenshots/task4b.png)





\## Task 5 – Merge into main

In Clone A, I merged `feature/overtime-pay` into `main`, confirmed tests pass, and pushed `main`.



!\[Task 5 evidence](screenshots/task5.png)





\## Task 6 – Tag

I tagged the final commit `v1.0-synced` and pushed it with `git push --tags`.



!\[Task 6 evidence](screenshots/task6.png)



\---



\## Questions



\### 1. What did the rejected push error message tell you, and why did it happen?

The error said `! \[rejected] feature/overtime-pay -> feature/overtime-pay (fetch first)` and `failed to push some refs`. The hints explained that the remote contains work I don't have locally, usually because another repository pushed to the same branch, and that I should integrate the remote changes before pushing again. It happened because the other clone had already pushed a new commit to `feature/overtime-pay`. My local branch didn't contain that commit, so my push wasn't a fast-forward. If GitHub had accepted it, the other clone's commit would have been overwritten and lost, so Git refused the push.



\### 2. What's the actual difference between how you resolved Task 3 (merge) vs Task 4 (rebase)?

With the merge in Task 3, Git kept both histories as they were and created a new merge commit (`ea16135`) with two parents: Clone B's rounding commit and Clone A's overtime commit. No existing commit was changed, and the graph shows the branches splitting and joining again. With the rebase in Task 4, Git temporarily removed my local holiday commit, moved my branch to the latest remote commit, and replayed my change on top as a new commit with a new hash (`78d25b3` became `6978fd3`). There was no merge commit, and the history stayed a straight line. Because my commit now came after everything on the remote, the push was a normal fast-forward and did not need `--force`. In both cases I still had to resolve the same kind of conflict by hand, but the merge records the conflict in a merge commit, while the rebase builds it into my rewritten commit.



\### 3. What one habit would have avoided both rejected pushes in this lab?

Fetching (or `git pull`) right before starting new work and again right before pushing. If each clone had pulled the latest `feature/overtime-pay` first, it would have already included the other clone's commit, and the push would have been a fast-forward instead of being rejected.



\### 4. Which approach – merge or rebase – would you default to on a shared team branch, and why?

I would default to rebasing my own local, unpushed commits onto the latest remote branch before I push (`git pull --rebase`), because it keeps the shared history linear and easy to read, like in Task 4. But I would never rebase commits that teammates already have, since rebasing rewrites commit hashes and would force everyone else to fix their clones or use force pushes. For combining a finished feature branch into `main`, I would use a merge (like Task 5), because it is safe and keeps a clear record of when the feature was integrated.

